(function () {
  const gsap = window.gsap;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function label(element, key) {
    element.dataset.i18n = key;
    element.textContent = window.tomanTranslate(key);
  }

  const process = document.querySelector(".process");
  if (process) {
    const steps = [...process.querySelectorAll("[data-step]")];
    const scenes = [...process.querySelectorAll("[data-scene]")];
    const progress = [...process.querySelectorAll(".process-meter span")];
    const play = process.querySelector("[data-process-play]");
    let sceneAnimation;
    let selected = 0;

    function showStep(index) {
      selected = index;
      sceneAnimation?.revert();
      scenes.forEach((scene, i) => { scene.hidden = i !== index; });
      steps.forEach((step, i) => {
        if (i === index) step.setAttribute("aria-current", "step");
        else step.removeAttribute("aria-current");
      });
      progress.forEach((segment, i) => segment.classList.toggle("is-current", i <= index));

      if (!gsap || motion.matches) return;
      const scene = scenes[index];
      const objects = scene.querySelectorAll(".message-visual, .editor-visual, .test-visual > div, .delivery-visual, .delivery-check");
      sceneAnimation = gsap.timeline();
      sceneAnimation.from(scene.querySelector(".scene-text"), { opacity: .3, x: 24, duration: .46, ease: "power2.out" });
      sceneAnimation.from(objects, { opacity: 0, y: 19, scale: .91, duration: .48, stagger: .12, ease: "back.out(1.6)" }, 0);
      const pointer = scene.querySelector(".scene-pointer");
      if (pointer) sceneAnimation.from(pointer, { opacity: 0, x: 30, y: 20, duration: .44, ease: "power2.out" }, .21);
    }

    function markPlay(playing, key) {
      label(play.querySelector("span"), key);
      play.querySelector("use").setAttribute("href", "assets/icons/interface.svg#" + (playing ? "pause" : "play"));
    }

    const timeline = gsap?.timeline({ paused: true, onComplete: () => markPlay(false, "process_replay") });
    const stepLength = 2.35;
    scenes.slice(1).forEach((_, i) => {
      timeline?.call(() => showStep(i + 1), [], (i + 1) * stepLength);
    });
    timeline?.to({}, { duration: stepLength }, (scenes.length - 1) * stepLength);

    steps.forEach((step, index) => {
      step.disabled = false;
      step.addEventListener("click", () => {
        timeline?.pause(0, true);
        markPlay(false, "process_play");
        showStep(index);
      });
    });

    play.addEventListener("click", () => {
      if (!timeline.paused() && timeline.progress() < 1) {
        timeline.pause();
        sceneAnimation?.pause();
        markPlay(false, "process_continue");
      } else {
        if (timeline.time() === 0 || timeline.progress() === 1) {
          showStep(0);
          timeline.restart();
        } else {
          sceneAnimation?.resume();
          timeline.resume();
        }
        markPlay(true, "process_pause");
      }
    });

    function refreshMotion() {
      play.hidden = !timeline || motion.matches;
      if (motion.matches) {
        timeline?.pause(0, true);
        markPlay(false, "process_play");
        showStep(selected);
      }
    }

    refreshMotion();
    motion.addEventListener("change", refreshMotion);
    showStep(0);
    if (!play.hidden) {
      timeline.play(0);
      markPlay(true, "process_pause");
    }
  }

  if (gsap && window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll(".collection").forEach((section) => {
        const hero = section.querySelector(".collection-hero");
        gsap.timeline({ scrollTrigger: { trigger: hero, start: "top 86%", once: true } })
          .from(hero.querySelector("[data-collection-icon]"), { scale: .6, rotate: -28, opacity: .3, duration: .72, ease: "back.out(1.65)" })
          .from(hero.querySelector(".collection-demo"), { y: 32, opacity: .45, duration: .6, ease: "power2.out" }, .12);
        gsap.to(hero, {
          "--glow-position": "92%",
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    });
  }

  for (const button of document.querySelectorAll("[data-demo-button]")) {
    button.hidden = false;
    button.addEventListener("click", () => {
      const demo = button.closest(".demo-display");
      const animated = gsap && !motion.matches;
      if (button.dataset.demo === "discord") {
        const response = demo.querySelector(".demo-output");
        response.hidden = false;
        if (animated) gsap.fromTo(response, { opacity: .2, y: 8 }, { opacity: 1, y: 0, duration: .36, overwrite: true });
      } else if (button.dataset.demo === "web") {
        const compact = demo.classList.toggle("is-mobile");
        label(button, compact ? "demo_desktop" : "demo_mobile");
      } else {
        const player = demo.querySelector(".game-player");
        const coin = demo.querySelector(".game-coin");
        const score = demo.querySelector(".game-score");
        if (animated && gsap.isTweening(player)) return;
        score.hidden = true;
        coin.hidden = false;
        const collect = () => { coin.hidden = true; score.hidden = false; };
        if (animated) {
          gsap.timeline()
            .to(player, { x: 60, y: -25, duration: .27, ease: "power2.out" })
            .call(collect)
            .to(player, { x: 0, y: 0, duration: .4, ease: "power2.inOut" });
        } else {
          collect();
        }
      }
    });
  }
})();
