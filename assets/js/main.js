/* =====================================================================
   DONECK — взаємодії промосторінки
   Увесь код працює без залежностей і без генерації контенту.
   ===================================================================== */
(() => {
  "use strict";

  const tabletWidth = 1024;
  const mobileWidth = 767;

  document.documentElement.classList.add("js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const ENABLE_FULLSCREEN_ON_CLICK = false;
  const ENABLE_CAROUSEL_SWIPE_ON_ALL_SCREENS = true;
  const CAROUSEL_CONFIG = Object.freeze({
    autoplayDelay: 5000,
    defaultItemLabel: "модель",
    swipeThreshold: 48,
  });
  const siteHeader = document.getElementById("siteHeader");
  const scrollScenes = [...document.querySelectorAll("[data-scroll-scene]")];
  const scrollItems = [...document.querySelectorAll("[data-scroll-item]")];
  let frameRequested = false;

  const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);

  const isCarouselSwipeEnabled = () => ENABLE_CAROUSEL_SWIPE_ON_ALL_SCREENS || window.innerWidth <= tabletWidth;

  const setSceneProgress = (section, progress) => {
    const remaining = 1 - progress;
    const compactMotion = window.innerWidth <= mobileWidth;

    section.style.setProperty("--scroll-progress", progress.toFixed(4));

    if (section.classList.contains("doneck-artefact")) {
      if (reducedMotion) {
        section.style.setProperty("--scene-brightness", "0.5");
        section.style.setProperty("--scene-y", "0px");
        section.style.setProperty("--scene-y-small", "0px");
        return;
      }

      section.style.setProperty("--scene-brightness", (1 - progress * (compactMotion ? 0.72 : 0.92)).toFixed(3));
      section.style.setProperty("--scene-y", `${remaining * (compactMotion ? 300 : 280) - progress * (compactMotion ? 200 : 330)}px`);
      section.style.setProperty("--scene-y-small", `${remaining * (compactMotion ? 54 : 132) - progress * (compactMotion ? 184 : 200)}px`);
    }

    if (section.classList.contains("doneck-point")) {
      const shipProgress = clamp(progress / 0.5);
      const rightProgress = clamp((progress - 0.18) / 0.34);
      const rightProgressSlow = clamp((progress - 0.28) / 0.54);
      const leftProgress = clamp((progress - 0.48) / 0.32);
      const pointIsMobile = window.innerWidth <= mobileWidth;
      const pointIsTablet = !pointIsMobile && window.innerWidth <= tabletWidth;
      const sinkDistance = pointIsMobile ? 145 : pointIsTablet ? 180 : 270;
      const opacityLoss = pointIsMobile ? 0.38 : pointIsTablet ? 0.5 : 0.62;
      const storyDistance = pointIsMobile ? 44 : pointIsTablet ? 72 : 150;

      section.style.setProperty("--scene-sink-y", `${shipProgress * sinkDistance}px`);
      section.style.setProperty("--scene-opacity", (1 - shipProgress * opacityLoss).toFixed(3));
      section.style.setProperty("--scene-x", `${(1 - rightProgress) * storyDistance}px`);
      section.style.setProperty("--scene-x-slow", `${(1 - rightProgressSlow) * storyDistance}px`);
      section.style.setProperty("--scene-x-negative", `${(1 - leftProgress) * -storyDistance}px`);
    }

    if (section.classList.contains("doneck-heritage")) {
      const copyProgress = clamp((progress - 0.18) / 0.34);
      section.style.setProperty("--scene-x-negative", `${(1 - copyProgress) * (compactMotion ? -34 : -170)}px`);
      section.style.setProperty("--scene-mask", `${remaining * (compactMotion ? 44 : 54)}%`);
    }

    if (section.classList.contains("doneck-palm")) {
      const copyProgress = clamp((progress - 0.18) / 0.34);
      const imageProgress = Math.pow(progress, 1.5);
      const imageStartY = 54 * 1.5;
      const imageEndY = 184 * 1.5;

      section.style.setProperty("--scene-x", `${(1 - copyProgress) * (compactMotion ? 34 : 170)}px`);
      section.style.setProperty("--scene-mask", `${remaining * (compactMotion ? 14 : 25)}%`);
      section.style.setProperty("--scene-palm-image-y", reducedMotion || !compactMotion ? "0px" : `${(1 - imageProgress) * imageStartY - imageProgress * imageEndY}px`);
    }

    if (section.classList.contains("doneck-footer")) {
      section.style.setProperty("--scene-scale", (1 + remaining * (compactMotion ? 0.45 : 0.82)).toFixed(3));
    }
  };

  const setItemProgress = (item, progress) => {
    const remaining = 1 - progress;
    const compactMotion = window.innerWidth <= mobileWidth;
    const watchStart = compactMotion ? 1 : 132;
    const watchEnd = compactMotion ? 100 : 248;
    const watchY = remaining * watchStart - progress * watchEnd;
    const backgroundY = watchY * 0.2;

    item.style.setProperty("--item-progress", progress.toFixed(4));
    item.style.setProperty("--scene-brightness", (0.6 + progress * 0.6).toFixed(3));
    item.style.setProperty("--scene-saturation", (0.6 + progress * 0.4).toFixed(3));
    item.style.setProperty("--scene-watch-y", `${watchY.toFixed(3)}px`);
    item.style.setProperty("--scene-background-y", `${backgroundY.toFixed(3)}px`);
    item.style.setProperty("--scene-background-scale", (0.985 + progress * 0.015).toFixed(3));
    item.style.setProperty("--scene-watch-scale", (0.9 + progress * 0.3).toFixed(3));
  };

  const updateScrollState = () => {
    frameRequested = false;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    if (reducedMotion) {
      scrollScenes.forEach((section) => setSceneProgress(section, 1));
      scrollItems.forEach((item) => setItemProgress(item, 1));
      return;
    }

    const viewportHeight = window.innerHeight;
    scrollScenes.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const progress = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height * 0.72));
      setSceneProgress(section, progress);
    });

    scrollItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const progress = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height * 0.55));
      setItemProgress(item, progress);
    });
  };

  const requestScrollUpdate = () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateScrollState);
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  requestScrollUpdate();

  // const navToggle = document.getElementById("navToggle");
  // const mainNav = document.getElementById("mainNav");

  // if (navToggle && mainNav) {
  //   const closeNavigation = () => {
  //     navToggle.setAttribute("aria-expanded", "false");
  //     mainNav.classList.remove("is-open");
  //   };

  //   navToggle.addEventListener("click", () => {
  //     const open = navToggle.getAttribute("aria-expanded") === "true";
  //     navToggle.setAttribute("aria-expanded", String(!open));
  //     mainNav.classList.toggle("is-open", !open);
  //   });

  //   mainNav.addEventListener("click", (event) => {
  //     if (event.target.closest("a")) closeNavigation();
  //   });

  //   document.addEventListener("keydown", (event) => {
  //     if (event.key === "Escape") closeNavigation();
  //   });

  //   document.addEventListener("click", (event) => {
  //     if (
  //       !mainNav.contains(event.target) &&
  //       !navToggle.contains(event.target)
  //     ) {
  //       closeNavigation();
  //     }
  //   });

  //   window.addEventListener("resize", () => {
  //     if (window.innerWidth > tabletWidth) closeNavigation();
  //   });
  // }

  const revealElements = [...document.querySelectorAll(".reveal")];
  revealElements.forEach((element) => {
    const delay = Number.parseInt(element.dataset.delay || "0", 10);
    element.style.setProperty("--d", `${Math.max(delay, 0)}ms`);
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const hero = document.getElementById("hero");
  const heroMessage = hero?.querySelector(".doneck-hero__message");
  const parallaxLayer = hero?.querySelector("[data-parallax='layer']");

  if (hero && parallaxLayer && finePointer && !reducedMotion) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      parallaxLayer.style.transform = `translate3d(${x * 30}px, ${y * 22}px, 0)`;
    });

    hero.addEventListener("pointerleave", () => {
      parallaxLayer.style.transform = "translate3d(0, 0, 0)";
    });
  }

  if (siteHeader) {
    siteHeader.style.setProperty("height", `${window.innerHeight}px`);
  }
  if (hero) {
    hero.style.setProperty("height", `${window.innerHeight}px`);
  }
  if (heroMessage) {
    heroMessage.style.setProperty("height", `${window.innerHeight - 32}px`);
  }

  const heroVideo = hero?.querySelector(".doneck-hero__video");
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    if (reducedMotion) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    } else {
      const playPromise = heroVideo.play();
      if (playPromise) playPromise.catch(() => {});
    }
  }

  document.querySelectorAll("[data-video-player]").forEach((player) => {
    const video = player.querySelector("video");
    const button = player.querySelector(".doneck-video-player__button");
    if (!video || !button) return;
    const playIcon = button.querySelector(".doneck-play-icon");
    const activeIconSource = playIcon?.dataset.activeSrc;
    if (playIcon && activeIconSource) {
      const activeIcon = playIcon.cloneNode();
      activeIcon.classList.add("doneck-play-icon--active");
      activeIcon.removeAttribute("data-active-src");
      activeIcon.src = activeIconSource;
      playIcon.after(activeIcon);
    }
    const playLabel = button.getAttribute("aria-label") || "Відтворити відео";
    const pauseLabel = playLabel.replace(/^Відтворити/, "Призупинити");

    const updateVideoState = () => {
      const playing = !video.paused && !video.ended;
      player.classList.toggle("is-playing", playing);
      button.setAttribute("aria-pressed", String(playing));
      button.setAttribute("aria-label", playing ? pauseLabel : playLabel);
    };

    button.addEventListener("click", () => {
      if (video.paused || video.ended) {
        video
          .play()
          .then(() => {
            if (ENABLE_FULLSCREEN_ON_CLICK && video.requestFullscreen && document.fullscreenElement !== video) {
              video.requestFullscreen().catch(() => {});
            }
          })
          .catch(() => {});
      } else {
        video.pause();
      }
    });

    video.addEventListener("play", updateVideoState);
    video.addEventListener("pause", updateVideoState);
    video.addEventListener("ended", updateVideoState);
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll("[data-carousel-slide]")];
    const previousButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    const dotsContainer = carousel.querySelector("[data-carousel-dots]");
    const swipeSurface = carousel.querySelector("[data-carousel-swipe]");
    if (slides.length < 2 || !dotsContainer) return;

    const singleSlideMode = carousel.dataset.carouselMode === "single";
    const itemLabel = carousel.dataset.carouselLabel || CAROUSEL_CONFIG.defaultItemLabel;
    let activeIndex = Math.max(
      0,
      slides.findIndex((slide) => slide.classList.contains("is-active")),
    );
    let timer = null;
    let paused = false;

    const dots = slides.map((slide, index) => {
      const dot = document.createElement("button");
      dot.className = "doneck-carousel-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Показати ${itemLabel} ${index + 1}`);
      dot.addEventListener("click", () => {
        showSlide(index);
        restartTimer();
      });
      dotsContainer.append(dot);
      return dot;
    });

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      const compactCarousel = window.innerWidth <= mobileWidth;
      const hideInactiveSlides = singleSlideMode || compactCarousel;
      carousel.style.setProperty("--carousel-offset", `${activeIndex * -100}%`);
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        if (hideInactiveSlides) {
          slide.setAttribute("aria-hidden", String(!active));
          slide.toggleAttribute("inert", !active);
        } else {
          slide.removeAttribute("aria-hidden");
          slide.removeAttribute("inert");
        }
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === activeIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    };

    const stopTimer = () => {
      window.clearInterval(timer);
      timer = null;
    };

    const startTimer = () => {
      if (reducedMotion || paused || document.hidden || timer) return;
      timer = window.setInterval(() => showSlide(activeIndex + 1), CAROUSEL_CONFIG.autoplayDelay);
    };

    const restartTimer = () => {
      stopTimer();
      startTimer();
    };

    if (swipeSurface) {
      swipeSurface.querySelectorAll("a[href], img").forEach((element) => {
        element.draggable = false;
      });

      let swipePointerId = null;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let suppressSwipeClick = false;

      const resetSwipe = (event) => {
        if (swipePointerId !== event.pointerId) return;
        if (swipeSurface.hasPointerCapture?.(event.pointerId)) {
          swipeSurface.releasePointerCapture(event.pointerId);
        }
        swipePointerId = null;
      };

      swipeSurface.addEventListener("pointerdown", (event) => {
        if (!isCarouselSwipeEnabled() || event.button !== 0) return;
        swipePointerId = event.pointerId;
        swipeStartX = event.clientX;
        swipeStartY = event.clientY;
      });

      swipeSurface.addEventListener("pointermove", (event) => {
        if (swipePointerId !== event.pointerId) return;
        const deltaX = event.clientX - swipeStartX;
        const deltaY = event.clientY - swipeStartY;

        if (Math.abs(deltaX) < CAROUSEL_CONFIG.swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY) || swipeSurface.hasPointerCapture?.(event.pointerId)) {
          return;
        }

        swipeSurface.setPointerCapture?.(event.pointerId);
      });

      swipeSurface.addEventListener("dragstart", (event) => {
        if (swipePointerId !== null) {
          event.preventDefault();
        }
      });

      swipeSurface.addEventListener("pointerup", (event) => {
        if (swipePointerId !== event.pointerId) return;
        const deltaX = event.clientX - swipeStartX;
        const deltaY = event.clientY - swipeStartY;
        resetSwipe(event);

        if (Math.abs(deltaX) < CAROUSEL_CONFIG.swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
          return;
        }

        suppressSwipeClick = true;
        showSlide(activeIndex + (deltaX < 0 ? 1 : -1));
        restartTimer();
        window.setTimeout(() => {
          suppressSwipeClick = false;
        }, 0);
      });

      swipeSurface.addEventListener(
        "click",
        (event) => {
          // Якщо це був свайп — скасовуємо клік.
          if (suppressSwipeClick) {
            event.preventDefault();
            event.stopPropagation();
            suppressSwipeClick = false;
            return;
          }

          // Клік по інтерактивному елементі (CTA-посилання картки) — не перехоплюємо:
          // перехід має спрацювати з першого разу, навіть коли картка ще не активна.
          if (event.target.closest("a[href], button")) {
            return;
          }

          const clickedSlide = event.target.closest("[data-carousel-slide]");

          if (clickedSlide) {
            const index = slides.indexOf(clickedSlide);
            if (index !== -1 && index !== activeIndex) {
              event.preventDefault();
              showSlide(index);
              restartTimer();
            }
          }
        },
        true,
      );
      swipeSurface.addEventListener("pointercancel", resetSwipe);
    }

    previousButton?.addEventListener("click", () => {
      showSlide(activeIndex - 1);
      restartTimer();
    });

    nextButton?.addEventListener("click", () => {
      showSlide(activeIndex + 1);
      restartTimer();
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(activeIndex - 1);
        restartTimer();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(activeIndex + 1);
        restartTimer();
      }
    });

    carousel.addEventListener("mouseenter", () => {
      paused = true;
      stopTimer();
    });
    carousel.addEventListener("mouseleave", () => {
      paused = false;
      startTimer();
    });
    carousel.addEventListener("focusin", () => {
      paused = true;
      stopTimer();
    });
    carousel.addEventListener("focusout", (event) => {
      if (carousel.contains(event.relatedTarget)) return;
      paused = false;
      startTimer();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopTimer();
      else startTimer();
    });

    window.addEventListener("resize", () => showSlide(activeIndex));

    showSlide(activeIndex);
    startTimer();
  });

  document.querySelectorAll("[data-drag-scroller]").forEach((scroller) => {
    let pointerId = null;
    let startX = 0;
    let startScroll = 0;

    scroller.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startScroll = scroller.scrollLeft;
      scroller.setPointerCapture(pointerId);
      scroller.classList.add("is-dragging");
    });

    scroller.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointerId) return;
      scroller.scrollLeft = startScroll - (event.clientX - startX);
    });

    const stopDragging = (event) => {
      if (event.pointerId !== pointerId) return;
      scroller.classList.remove("is-dragging");
      if (scroller.hasPointerCapture(pointerId)) {
        scroller.releasePointerCapture(pointerId);
      }
      pointerId = null;
    };

    scroller.addEventListener("pointerup", stopDragging);
    scroller.addEventListener("pointercancel", stopDragging);
    scroller.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      scroller.scrollBy({
        left: event.key === "ArrowRight" ? scroller.clientWidth : -scroller.clientWidth,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
  });

  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    accordion.querySelectorAll(".doneck-accordion__trigger").forEach((trigger) => {
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));
      if (!panel) return;

      trigger.addEventListener("click", () => {
        const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";
        trigger.setAttribute("aria-expanded", String(shouldOpen));

        if (shouldOpen) {
          panel.hidden = false;
          panel.style.maxHeight = "0px";
          window.requestAnimationFrame(() => {
            panel.style.maxHeight = `${panel.scrollHeight}px`;
          });
        } else {
          panel.style.maxHeight = `${panel.scrollHeight}px`;
          window.requestAnimationFrame(() => {
            panel.style.maxHeight = "0px";
          });
          window.setTimeout(() => {
            if (trigger.getAttribute("aria-expanded") === "false") {
              panel.hidden = true;
            }
          }, 260);
        }
      });
    });
  });
})();
