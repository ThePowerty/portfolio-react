export function enableSectionMotion(main, transition) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let frame = 0;
  let enteringSection;

  const stopTransition = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    transition.style.opacity = "";
  };

  const clearEntrance = () => {
    enteringSection?.classList.remove("section-entering");
    enteringSection = undefined;
  };

  const finishEntrance = (event) => {
    if (event.animationName === "section-enter" || event.animationName === "section-fade") {
      clearEntrance();
    }
  };

  const handleClick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target || target.parentElement !== main || link.target || link.hasAttribute("download")) return;

    event.preventDefault();
    stopTransition();
    clearEntrance();

    if (window.location.hash !== link.hash) {
      window.history.pushState(window.history.state, "", link.hash);
    }

    frame = window.requestAnimationFrame((startTime) => {
      const start = window.scrollY;
      const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const targetTop = target.getBoundingClientRect().top + start - scrollPadding;
      const destination = Math.max(0, Math.min(targetTop, root.scrollHeight - root.clientHeight));
      const reduce = reducedMotion.matches;
      const scrollDuration = reduce || Math.abs(destination - start) < 1 ? 0 : 420;
      const transitionDuration = reduce ? 320 : 640;
      let arrived = false;

      const render = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / transitionDuration, 1);
        transition.style.opacity = Math.sin(Math.PI * progress);
        if (!reduce) transition.style.setProperty("--section-sweep-y", `${progress * 110}vh`);

        if (!arrived) {
          const scrollProgress = scrollDuration ? Math.min(elapsed / scrollDuration, 1) : 1;
          const eased = 1 - (1 - scrollProgress) ** 3;
          window.scrollTo(0, start + (destination - start) * eased);

          if (scrollProgress === 1) {
            arrived = true;
            target.focus({ preventScroll: true });
            enteringSection = target;
            target.classList.add("section-entering");
          }
        }

        if (progress < 1) frame = window.requestAnimationFrame(render);
        else stopTransition();
      };

      render(startTime);
    });
  };

  const interruptEvents = ["wheel", "pointerdown", "keydown", "popstate"];
  document.addEventListener("click", handleClick);
  main.addEventListener("animationend", finishEntrance);
  interruptEvents.forEach((event) => window.addEventListener(event, stopTransition, { passive: true }));

  return () => {
    stopTransition();
    clearEntrance();
    document.removeEventListener("click", handleClick);
    main.removeEventListener("animationend", finishEntrance);
    interruptEvents.forEach((event) => window.removeEventListener(event, stopTransition));
  };
}
