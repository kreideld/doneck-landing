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
  // Тривалість і крива fade-in елемента мозаїки живуть у CSS-токенах
  // --doneck-mosaic-fade / --doneck-mosaic-ease (10-tokens.css), бо анімацію
  // веде саме CSS; тут лише затримки радіальної хвилі.
  const MOSAIC_CONFIG = Object.freeze({
    radialSpan: 1012, // тривалість радіальної хвилі збірки (від центру до країв), мс (880 × 1.15)
    radialJitter: 311, // випадкове відхилення появи всередині хвилі, мс (270 × 1.15)
  });
  const siteHeader = document.getElementById("siteHeader");
  const scrollScenes = [...document.querySelectorAll("[data-scroll-scene]")];
  const scrollItems = [...document.querySelectorAll("[data-scroll-item]")];
  let frameRequested = false;

  // Політ логотипа-орнамента (секція «Орнамент як дороговказ»): старт сегмента
  // обчислюється щокадру з живих rect — політ починається лише коли весь
  // логотип з'явився у в'юпорті (нижній край якоря сягнув нижнього краю екрана),
  // фініш — на фіксованому прогресі композиції. minSegment страхує від
  // вироджених сегментів на дуже низьких в'юпортах. bottomMargin — мінімальний
  // відступ нижнього краю логотипа від низу в'юпорта (частка від висоти).
  // Після приземлення логотип розчиняється: fadeStartViewport — частка висоти
  // в'юпорта, на яку мав піднятися годинник (початок розчинення), fadeEnd —
  // прогрес композиції, на якому непрозорість сягає нуля.
  const ORNAMENT_FLIGHT_CONFIG = Object.freeze({
    end: 0.65,
    minSegment: 0.05,
    bottomMargin: 0.05,
    fadeStartViewport: 0.5,
    fadeEnd: 0.85,
  });
  const ornamentFlight = document.querySelector("[data-ornament-flight]");
  const ornamentLogo = ornamentFlight ? ornamentFlight.querySelector("[data-ornament-logo]") : null;
  const ornamentStartAnchor = ornamentFlight ? ornamentFlight.querySelector('[data-ornament-anchor="start"]') : null;
  const ornamentEndAnchor = ornamentFlight ? ornamentFlight.querySelector('[data-ornament-anchor="end"]') : null;
  const ornamentWatchImage = ornamentFlight ? ornamentFlight.querySelector(".doneck-ornament__composition-watch") : null;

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

  // Позиція й масштаб польоту міряються з живих якорів кожен кадр, тому логотип
  // точно збігається зі зіркою стели та орнаментом циферблата на будь-якій
  // ширині; реверсивність — наслідок scroll-linked формули (без одноразових станів).
  const updateOrnamentFlight = (progress, compRect) => {
    if (!ornamentLogo || !ornamentStartAnchor || !ornamentEndAnchor || !compRect) return;

    if (reducedMotion) {
      // Домовленість: без анімації логотип залишається на стелі (статичний дизайн)
      ornamentLogo.style.setProperty("--ornament-flight", "0");
      ornamentLogo.style.setProperty("--ornament-fade", "0");
      return;
    }

    const startRect = ornamentStartAnchor.getBoundingClientRect();
    const endRect = ornamentEndAnchor.getBoundingClientRect();
    const logoWidth = ornamentLogo.offsetWidth;
    if (!startRect.width || !endRect.width || !logoWidth) return;

    // Порог «логотип повністю у в'юпорті» у одиницях прогресу композиції
    // (та сама формула (vh − top)/(vh + h·0.55), що й у data-scroll-item).
    const viewportHeight = window.innerHeight;
    const startFull = (startRect.bottom - compRect.top) / (viewportHeight + compRect.height * 0.55);
    const segmentStart = Math.min(startFull, ORNAMENT_FLIGHT_CONFIG.end - ORNAMENT_FLIGHT_CONFIG.minSegment);
    const flight = clamp((progress - segmentStart) / (ORNAMENT_FLIGHT_CONFIG.end - segmentStart));
    const eased = flight * flight * (3 - 2 * flight); // smoothstep — плавні старт і фініш

    // Безпечна зона: нижній край логотипа — точна лінійна інтерполяція нижніх
    // країв якорів, тому досить клампити сам прогрес польоту. Рух просто
    // призупиняється на тій самій траєкторії, доки циферблат не увійде в зону
    // 5% відступу від низу в'юпорта, — потім логотип сідає на нього. Де політ
    // і так не перетинає лінію, кламп не діє.
    const flightBottomDelta = endRect.bottom - startRect.bottom;
    const safeFlight = flightBottomDelta > 0
      ? clamp(Math.min(eased, (viewportHeight * (1 - ORNAMENT_FLIGHT_CONFIG.bottomMargin) - startRect.bottom) / flightBottomDelta))
      : eased;

    // Розчинення логотипа після приземлення: коли верх зображення годинника
    // піднімається до fadeStartViewport висоти в'юпорта, плавно (smoothstep)
    // зводимо непрозорість до нуля на fadeEnd прогресу композиції — далі
    // годинник без логотипа. Годинник статичний у потоці, тому прогрес, на
    // якому він перетинає позначку, обчислюється точно з поточних rect без
    // стану: скрол назад повертає логотип. Старт не раніше фактичної посадки:
    // посадка = max(кінець сегмента польота, вхід циферблата в безпечну зону),
    // інакше на низьких в'юпортах логотип почав би танути ще на траєкторії.
    // Якщо вікно стискається (дуже широкий/низький в'юпорт), знаменник з
    // підлогою 0.01 все одно завершує розчинення на fadeEnd.
    const fadeTravelPerProgress = viewportHeight + compRect.height * 0.55;
    const fadeTriggerTop = ornamentWatchImage
      ? ornamentWatchImage.getBoundingClientRect().top
      : endRect.top;
    const fadeSafeProgress = progress
      + (endRect.bottom - viewportHeight * (1 - ORNAMENT_FLIGHT_CONFIG.bottomMargin)) / fadeTravelPerProgress;
    const fadeStartProgress = Math.max(
      progress + (fadeTriggerTop - viewportHeight * ORNAMENT_FLIGHT_CONFIG.fadeStartViewport) / fadeTravelPerProgress,
      ORNAMENT_FLIGHT_CONFIG.end,
      fadeSafeProgress,
    );
    const fadeLinear = clamp((progress - fadeStartProgress) / Math.max(ORNAMENT_FLIGHT_CONFIG.fadeEnd - fadeStartProgress, 0.01));
    const fade = fadeLinear * fadeLinear * (3 - 2 * fadeLinear);

    ornamentLogo.style.setProperty("--ornament-flight-dx", `${((endRect.left + endRect.width / 2) - (startRect.left + startRect.width / 2)).toFixed(2)}px`);
    ornamentLogo.style.setProperty("--ornament-flight-dy", `${((endRect.top + endRect.height / 2) - (startRect.top + startRect.height / 2)).toFixed(2)}px`);
    ornamentLogo.style.setProperty("--ornament-flight-scale", (endRect.width / startRect.width).toFixed(4));
    ornamentLogo.style.setProperty("--ornament-flight", safeFlight.toFixed(4));
    ornamentLogo.style.setProperty("--ornament-fade", fade.toFixed(4));
  };

  const setItemProgress = (item, progress, itemRect) => {
    if (item.hasAttribute("data-ornament-flight")) {
      item.style.setProperty("--item-progress", progress.toFixed(4));
      updateOrnamentFlight(progress, itemRect);
      return;
    }

    const remaining = 1 - progress;
    const compactMotion = window.innerWidth <= mobileWidth;
    const watchStart = compactMotion ? 1 : 132;
    const watchEnd = compactMotion ? 100 : 248;
    const watchY = remaining * watchStart - progress * watchEnd;
    const backgroundY = watchY * 0.2;
    // Колір годинника завершується на 20% раніше (0.8 замість 1.0) — рампа крутіша.
    const watchColorT = Math.min(progress / 0.8, 1);
    // Фон розчиняється у чорному: з 45% прогресу, темний (0.25) на 70%, до 0.15 на 100%.
    const backgroundOpacity = progress <= 0.45
      ? 1
      : progress <= 0.7
        ? 1 - ((progress - 0.45) / 0.25) * 0.75
        : 0.25 - ((progress - 0.7) / 0.3) * 0.1;

    item.style.setProperty("--item-progress", progress.toFixed(4));
    item.style.setProperty("--scene-brightness", (0.6 + progress * 0.6).toFixed(3));
    item.style.setProperty("--scene-saturation", (0.6 + progress * 0.4).toFixed(3));
    item.style.setProperty("--scene-background-opacity", backgroundOpacity.toFixed(3));
    item.style.setProperty("--scene-watch-brightness", (0.6 + watchColorT * 0.6).toFixed(3));
    item.style.setProperty("--scene-watch-saturation", (0.6 + watchColorT * 0.4).toFixed(3));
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
      setItemProgress(item, progress, rect);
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

  // =====================================================================
  // Орнамент-вишиванка (doneck-mosaic): точна векторна збірка з елементів.
  // Розмічення: figure.doneck-mosaic[data-mosaic][data-mosaic-vector] —
  // шлях до SVG, зтрасованого офлайн з 2K-апскейлу орнаменту.
  // Радіальна хвиля від центру зірки до країв + мікро-scale, без зміщень.
  // Старт — коли локальна композиція з орнаментом (колонка фактів у «Час
  // гартує пам'ять», третій блок композиції в heritage) потрапляє у зону
  // огляду; один раз. Оборотні секції (data-mosaic-reversible) додатково
  // розбираються дзеркальною хвилею при виході з зони огляду.
  // За prefers-reduced-motion або без IntersectionObserver — статичний
  // орнамент; за будь-якого збою — SVG звичайним <img>.
  // =====================================================================
  const mosaicFigures = [...document.querySelectorAll("[data-mosaic]")];
  const mosaicSections = new Map();
  // Секції, які вже запустили збірку: фігури, що добудувалися пізніше,
  // мають зібратися одразу, а не зависнути невидимими назавжди.
  const mosaicTriggered = new WeakSet();
  // Секції з оборотною мозаїкою (data-mosaic-reversible): розбираються при
  // виході з зони огляду і збираються знову при поверненні.
  const mosaicReversible = new WeakSet();

  // Запасний порядок, якщо getBBox недоступний: рівномірно випадкові затримки
  const fallbackDelays = (count) =>
    Array.from({ length: count }, () =>
      Math.round(Math.random() * (MOSAIC_CONFIG.radialSpan + MOSAIC_CONFIG.radialJitter)),
    );

  // Векторний варіант: точна геометрія трасується офлайн з 2K-апскейлу
  // орнаменту (assets/images/doneck-vyshyvanka.svg); скрипт лише завантажує
  // файл, додає класи і затримки появи. Будь-який збій — статичний SVG
  // звичайним <img>.
  const assignVectorDelays = (svg, cubes) => {
    let delays;
    try {
      const viewBox = svg.viewBox.baseVal;
      const centerX = viewBox.width / 2;
      const centerY = viewBox.height / 2;
      let maxDist = 0;
      const distances = [];
      cubes.forEach((cube) => {
        const box = cube.getBBox();
        const dist = Math.hypot(box.x + box.width / 2 - centerX, box.y + box.height / 2 - centerY);
        distances.push(dist);
        if (dist > maxDist) maxDist = dist;
      });
      // Радіальна хвиля від центру зірки до країв + легкий випадковий розкид
      delays = distances.map((dist) =>
        Math.round((maxDist > 0 ? dist / maxDist : 0) * MOSAIC_CONFIG.radialSpan + Math.random() * MOSAIC_CONFIG.radialJitter),
      );
    } catch (error) {
      delays = fallbackDelays(cubes.length);
    }
    // Дзеркальні затримки зворотної хвилі: крайні елементи зникають першими,
    // розбирання схлопується до центру (для data-mosaic-reversible).
    const maxDelay = Math.max(...delays);
    cubes.forEach((cube, index) => {
      cube.classList.add("doneck-mosaic__cube");
      cube.style.setProperty("--d", `${delays[index]}ms`);
      cube.style.setProperty("--d-out", `${maxDelay - delays[index]}ms`);
    });
  };

  const buildVectorMosaicFromFile = (figure, url, options = {}) => {
    const animated = options.animated !== false;
    return fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("SVG-орнамент не завантажився");
        return response.text();
      })
      .then((text) => {
        const doc = new DOMParser().parseFromString(text, "image/svg+xml");
        if (doc.querySelector("parsererror")) throw new Error("SVG-орнамент пошкоджений");
        const svg = doc.documentElement;
        if (!svg || svg.nodeName.toLowerCase() !== "svg") throw new Error("Це не SVG-файл");
        // Санітизація перед вставкою в живий DOM: лишаємо лише контури.
        // DOMParser не виконує вміст, але після figure.append(svg) скрипти
        // та inline-обробники оживають — прибираємо їх одразу.
        svg.querySelectorAll("script").forEach((el) => el.remove());
        svg.querySelectorAll("*").forEach((el) => {
          for (const attr of [...el.attributes]) {
            if (/^on/i.test(attr.name)) el.removeAttribute(attr.name);
          }
        });
        const cubes = svg.querySelectorAll("path");
        if (cubes.length === 0) throw new Error("SVG-орнамент без елементів");
        svg.classList.add("doneck-mosaic__vector");
        svg.setAttribute("aria-hidden", "true");
        figure.append(svg);
        if (animated) {
          assignVectorDelays(svg, cubes);
        } else {
          // Статичний орнамент: показуємо все одразу, без спостереження
          figure.classList.add("is-static");
        }
        return true;
      });
  };

  // Резервний варіант за будь-якого збою: SVG звичайним зображенням —
  // статично, але завжди видимий (працює навіть із file://).
  const injectMosaicFallbackImage = (figure, url) => {
    figure.classList.add("is-static");
    if (figure.querySelector("img")) return;
    const image = document.createElement("img");
    image.className = "doneck-mosaic__fallback";
    image.src = url;
    image.alt = "";
    figure.append(image);
  };

  // Спостерігаємо за локальною композицією з орнаментом, а не за цілою
  // секцією: секція на мобільних набагато вища за орнамент, і збірка
  // завершувалася б до того, як орнамент з'явиться на екрані.
  // У «Дорозі додому» локальною композицією є сама фігура орнамента.
  const mosaicTarget = (figure) =>
    figure.closest(
      ".doneck-time__facts, .doneck-heritage__composition-item, .doneck-details__ornament",
    ) ||
    figure.closest("section") ||
    figure;

  const animatedMosaic = !reducedMotion && "IntersectionObserver" in window;
  const mosaicObserver = animatedMosaic
    ? new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            const figures = mosaicSections.get(entry.target);
            if (!figures) return;
            // Оборотна секція: тримаємо спостереження назавжди і тоглимо
            // збірку за тією ж межею видимості, що і в reveal.
            if (mosaicReversible.has(entry.target)) {
              const visible = entry.isIntersecting && entry.intersectionRatio >= 0.08;
              figures.forEach((figure) => figure.classList.toggle("is-assembled", visible));
              if (visible) mosaicTriggered.add(entry.target);
              else mosaicTriggered.delete(entry.target);
              return;
            }
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            mosaicTriggered.add(entry.target);
            figures.forEach((figure) => figure.classList.add("is-assembled"));
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      )
    : null;

  mosaicFigures.forEach((figure) => {
    const url = figure.dataset.mosaicVector;
    if (!url) return;
    if (!animatedMosaic) {
      // Статичний орнамент: без анімації і спостереження за секцією
      buildVectorMosaicFromFile(figure, url, { animated: false }).catch(() =>
        injectMosaicFallbackImage(figure, url),
      );
      return;
    }
    buildVectorMosaicFromFile(figure, url)
      .then(() => {
        const target = mosaicTarget(figure);
        if (figure.hasAttribute("data-mosaic-reversible")) mosaicReversible.add(target);
        const figures = mosaicSections.get(target) || [];
        if (figures.length === 0) {
          mosaicSections.set(target, figures);
          mosaicObserver.observe(target);
        }
        figures.push(figure);
        // Композиція вже у зоні огляду (фігура будувалася довше тригера):
        // збираємо негайно, інакше фігура залишилась би невидимою.
        if (mosaicTriggered.has(target)) figure.classList.add("is-assembled");
      })
      .catch(() => injectMosaicFallbackImage(figure, url));
  });
})();
