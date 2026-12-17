document.addEventListener("DOMContentLoaded", function () {
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const revealInset = Math.min(112, Math.round(window.innerHeight * .17));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.replace("reveal-pending", "reveal-entered");
        revealObserver.unobserve(target);
      });
    }, { rootMargin: "0px 0px -" + revealInset + "px 0px" });

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight - revealInset) {
        element.classList.add("reveal-entered");
        return;
      }
      element.classList.add("reveal-pending");
      revealObserver.observe(element);
    });
  }

  // Tema claro/escuro independente do sistema de idiomas.
  var root = document.documentElement;
  var themeButton = document.getElementById("theme-toggle");
  var savedTheme = window.tomanPreferences.get("toman-theme");

  var systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var currentTheme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (systemPrefersDark ? "dark" : "light");

  function applyTheme(theme) {
    currentTheme = theme;
    root.setAttribute("data-theme", theme);
    var label = window.tomanTranslate(theme === "dark" ? "theme_light" : "theme_dark");
    if (themeButton) {
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
    }
  }

  applyTheme(currentTheme);

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      window.tomanPreferences.set("toman-theme", nextTheme);
    });
  }

  var languageSelect = document.getElementById("lang");
  if (languageSelect) languageSelect.addEventListener("change", function () { applyTheme(currentTheme); });

  var profile = window.tomanProfile;
  if (!profile) return;

  var photo = document.querySelector("[data-profile-photo]");
  if (photo && profile.photo) photo.src = profile.photo;

  document.querySelectorAll("[data-profile-text]").forEach(function (element) {
    var value = profile[element.dataset.profileText];
    if (!value) return;
    element.textContent = value;
    element.closest("[data-profile-field]").hidden = false;
  });

  document.querySelectorAll("[data-contact-link]").forEach(function (link) {
    var channel = link.dataset.contactLink;
    var value = profile[channel];
    if (!value) return;
    if (channel === "email") {
      if (!/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value)) return;
      link.href = "mailto:" + value;
      var address = link.querySelector("[data-email-address]");
      if (address) address.textContent = value;
    } else {
      try {
        var url = new URL(value);
        if (url.protocol !== "https:") return;
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } catch (error) {
        return;
      }
    }
    link.hidden = false;
    var placeholder = link.parentElement.querySelector("[data-contact-placeholder]");
    if (placeholder) placeholder.hidden = true;
  });
});
