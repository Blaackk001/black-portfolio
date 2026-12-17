(function () {
  const cookieName = "toman-consent-v1";
  const preferenceKeys = ["lang", "toman-theme"];
  let pageChoice = null;

  function savedChoice() {
    try {
      const entry = document.cookie.split(/;\s*/).find((item) => item.startsWith(cookieName + "="));
      const value = entry?.slice(cookieName.length + 1);
      return value === "accepted" || value === "rejected" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function read(storage, key) {
    try { return window[storage].getItem(key); } catch (error) { return null; }
  }

  function write(storage, key, value) {
    try {
      if (value === null) window[storage].removeItem(key);
      else window[storage].setItem(key, value);
    } catch (error) {
      // Storage may be blocked by the browser.
    }
  }

  window.tomanPreferences = {
    get(key) {
      const saved = savedChoice() === "accepted" ? read("localStorage", key) : null;
      return saved ?? read("sessionStorage", key);
    },
    set(key, value) {
      write("sessionStorage", key, value);
      if (savedChoice() === "accepted") write("localStorage", key, value);
    }
  };

  document.body.insertAdjacentHTML("beforeend", `
    <aside class="consent-panel" id="cookie-panel" aria-labelledby="cookie-title" hidden>
      <h2 id="cookie-title" data-i18n="cookie_title">Cookies e preferências</h2>
      <p data-i18n="cookie_note">Podemos lembrar tema e idioma entre visitas? Sua decisão fica em um cookie por até 180 dias.</p>
      <a class="text-link" href="seguranca.html#cookies" data-i18n="cookie_details">Como usamos o armazenamento</a>
      <div class="consent-actions">
        <button class="btn alt" type="button" data-cookie-choice="rejected" data-i18n="cookie_reject">Só essenciais</button>
        <button class="btn alt" type="button" data-cookie-choice="accepted" data-i18n="cookie_accept">Permitir preferências</button>
      </div>
    </aside>
  `);

  const panel = document.getElementById("cookie-panel");
  const manage = document.getElementById("cookie-settings");
  const buttons = panel.querySelectorAll("[data-cookie-choice]");
  let openedFromFooter = false;

  function show(isVisible) {
    panel.hidden = !isVisible;
    manage.setAttribute("aria-expanded", String(isVisible));
  }

  show(savedChoice() === null);
  manage.hidden = false;
  manage.addEventListener("click", () => {
    openedFromFooter = true;
    show(true);
    const consent = savedChoice() ?? pageChoice;
    const currentChoice = [...buttons].find((button) => button.dataset.cookieChoice === consent);
    (currentChoice ?? buttons[0]).focus();
  });

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.cookieChoice;
      const current = preferenceKeys.map((key) => window.tomanPreferences.get(key));
      try {
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = cookieName + "=" + next + "; Max-Age=15552000; Path=/; SameSite=Lax" + secure;
      } catch (error) {
        // The choice remains active on this page when cookies are blocked.
      }
      const stored = savedChoice();
      pageChoice = stored === next ? null : next;
      preferenceKeys.forEach((key, index) => {
        const value = current[index];
        if (value !== null) write("sessionStorage", key, value);
        write("localStorage", key, next === "accepted" && stored === next ? value : null);
      });
      show(false);
      if (openedFromFooter) manage.focus();
      openedFromFooter = false;
    });
  });
})();
