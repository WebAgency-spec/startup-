(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }));
  }

  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add("is-visible"));

  const section = document.querySelector(".spiral-section");
  const stage = document.querySelector(".spiral-stage");
  const cards = [...document.querySelectorAll(".helix-card")];

  if (section && stage && cards.length && !reduceMotion) {
    let targetProgress = 0;
    let currentProgress = 0;
    let frame = 0;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - innerHeight);
      targetProgress = Math.max(0, Math.min(1, -rect.top / travel));
    };

    const draw = progress => {
      const spin = progress * 720;
      const compact = innerWidth <= 800;
      const radius = compact ? 155 : 230;
      const verticalGap = compact ? 57 : 72;

      cards.forEach((card, i) => {
        const angle = (i * (360 / cards.length) + spin) * Math.PI / 180;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const y = (i - (cards.length - 1) / 2) * verticalGap + (progress - .5) * -110;
        const facing = -angle * 180 / Math.PI;
        const depth = (z + radius) / (radius * 2);

        card.style.transform =
          `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${facing}deg)`;
        card.style.zIndex = String(Math.round(depth * 100));
        card.style.setProperty("--card-light", String(.62 + depth * .38));
      });
    };

    const animate = () => {
      // Exponential easing makes the cards glide toward the scroll position
      // without depending on the browser's scroll-event frequency.
      currentProgress += (targetProgress - currentProgress) * 0.105;
      if (Math.abs(targetProgress - currentProgress) < 0.00035) {
        currentProgress = targetProgress;
        draw(currentProgress);
        frame = 0;
        return;
      }
      draw(currentProgress);
      frame = requestAnimationFrame(animate);
    };

    const requestUpdate = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(animate);
    };

    addEventListener("scroll", requestUpdate, { passive: true });
    addEventListener("resize", requestUpdate, { passive: true });
    measure();
    currentProgress = targetProgress;
    draw(currentProgress);
  }

  addEventListener("pageshow", () => {
    if (!("IntersectionObserver" in window)) items.forEach(item => item.classList.add("is-visible"));
  });
})();
/* Mini-browser concept switcher */
(() => {
 const frame=document.getElementById("demo-preview-frame");
 const address=document.getElementById("demo-current-url");
 const choices=[...document.querySelectorAll(".demo-choice[data-demo-src]")];
 if(!frame||!choices.length)return;
 choices.forEach(choice=>choice.addEventListener("click",()=>{
   choices.forEach(item=>item.classList.toggle("active",item===choice));
   frame.src=choice.dataset.demoSrc;
   if(address)address.textContent="sweb.studio / previews / "+choice.dataset.demoName;
 }));
})();