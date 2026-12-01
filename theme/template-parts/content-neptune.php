<?php
if (!defined("ABSPATH")) {
    exit();
} ?>

<div class="neptune-category-page">
  <header class="neptune-header" id="siteHeader">
      <video
          class="neptune-hero__video"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          poster="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/header-video-placeholder-horizontal.webp"
          aria-hidden="true">
              <source src="<?php echo get_stylesheet_directory_uri(); ?>/assets/videos/header-horizontal.mp4" type="video/mp4" />
          <!--<source src="<?php echo get_stylesheet_directory_uri(); ?>/assets/videos/header-vertical.mp4" type="video/mp4" />-->
      </video>
    <div class="neptune-hero__shade" aria-hidden="true"></div>
    <div class="neptune-container neptune-hero__content">
      <div class="neptune-hero" id="hero">
        <div class="neptune-hero__brand-line">
          <img
            class="neptune-hero__logo"
            src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/logo.webp"
            alt="NEPTUNE"
            width="133"
            height="17"
            loading="lazy"
          />
        </div>
        <div class="neptune-hero__message" data-parallax="layer">
          <img
            class="neptune-hero__brand reveal"
            src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/header-brand.webp"
            alt="NEPTUNE by Kleynod"
            loading="lazy"
          />
          <h1 class="neptune-hero__title reveal" data-delay="180">
            Українська сила. Вражаюча точність
          </h1>
        </div>
      </div>
    </div>
  </header>

  <main class="neptune-main">
    <section
      class="neptune-artefact neptune-scroll-scene"
      id="artefact"
      data-scroll-scene
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-artefact__inner">
          <h2 class="neptune-section-title reveal">
            Артефакт події, що змінила хід історії
          </h2>
          <figure class="neptune-artefact__visual">
            <img
              class="neptune-artefact__watch"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/artefact-watches.webp"
              alt="Годинник NEPTUNE зі світлим циферблатом і помаранчевим ремінцем"
              width="1148"
              height="1468"
              loading="lazy"
            />
          </figure>
          <div class="neptune-artefact__copy neptune-text-section">
            <p>
              Лімітована серія, присвячена ураженню крейсера «москва». У
              безелі — алюміній, з якого роблять ракети «NEPTUNE». На кришці
              — номери двох ракет, що відправили флагман на дно.
            </p>
            <p>
              Сучасний український годинник, в якому поєднано історичну
              подію і швейцарську механіку Sellita.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      class="neptune-point neptune-scroll-scene"
      id="point"
      data-scroll-scene
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-point__inner">
          <div class="neptune-point__heading reveal">
            <h2 class="neptune-section-title">NEPTUNE ТОЧКА ВІДЛІКУ</h2>
            <p>13 квітня 2022 року</p>
          </div>
          <div class="neptune-point__sea" aria-hidden="true">
            <img
              class="neptune-point__ship"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/point-ship.svg"
              alt=""
              loading="lazy"
            />
            <img
              class="neptune-point__waves"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/point-waves.svg"
              alt=""
              loading="lazy"
            />
          </div>
          <div class="neptune-point__event">
            <article
              class="neptune-point__story neptune-point__story--right neptune-text-section"
            >
              <h3>Подія</h3>
              <p>
                Російський флагман ховався за низькими хмарами, впевнений у
                своїй невразливості, але природа Чорного моря стала на бік
                України. Від виявлення цілі до ураження рішення та точного
                удару — менше години.
              </p>
              <p>
                Крейсер «москва» — океанський гігант, збудований в
                українському Миколаєві і посланий за відомим курсом на
                Зміїному, — зустрівся з двома ракетами «NEPTUNE», що
                назавжди забрали його на дно.
              </p>
            </article>
          </div>
          <div class="neptune-point__artifact">
            <article
              class="neptune-point__story neptune-point__story--left neptune-text-section"
            >
              <h3>Артефакт</h3>
              <p>
                Знищення флагмана стало переломним моментом, який повернув
                людям віру — що ми можемо перемагати. Ця подія дала старт
                лінійці годинників NEPTUNE by KLEYNOD.
              </p>
            </article>
            <img
              class="neptune-point__watch"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/point-watches.webp"
              alt="Синій годинник NEPTUNE"
              width="934"
              height="1338"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="neptune-operations" id="operations">
      <div class="neptune-container">
        <div class="neptune-operations__inner">
          <div class="neptune-operations__headline reveal">
            <h2>
              <span>НЕМОЖЛИВІ</span>
              <span>ОПЕРАЦІЇ —</span>
              <span>СТАЛИ</span>
              <span>БУДЕННІСТЮ</span>
            </h2>
            <p>
              завдяки зброярам, які створюють українську зброю та
              військовим, які застосовують її в бою
            </p>
          </div>
          <div
            class="neptune-operations__facts reveal reveal--right"
            data-delay="240"
          >
            <figure class="neptune-operations__fact">
              <img
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/operations-launch.webp"
                alt="Пуск ракети Р-360 «NEPTUNE»"
                width="490"
                height="280"
                loading="lazy"
              />
              <figcaption>
                Ракета Р-360 «NEPTUNE», розроблена КБ «Луч», успішно склала
                іспит у бою 13 квітня 2022 року. Сьогодні вона продовжує
                регулярно та ефективно вражати цілі на території ворога.
              </figcaption>
            </figure>
            <figure class="neptune-operations__fact">
              <img
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/operations-cruiser.webp"
                alt="Уражений крейсер «москва»"
                width="490"
                height="280"
                loading="lazy"
              />
              <figcaption>
                Знищення флагмана ворожого флоту силами ВМС України чітко
                окреслило межі: присутність ворога на нашій території
                означає його ліквідацію.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section class="neptune-creation neptune-video-section" id="creation">
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-video-section__inner">
          <div
            class="neptune-video-player neptune-video-player--creation reveal"
            data-video-player
          >
            <video
              class="neptune-video-player__media"
              preload="metadata"
              playsinline
              poster="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/creation-poster.webp"
            >
              <source
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/videos/neptune-idea.mp4"
                type="video/mp4"
              />
            </video>
            <div
              class="neptune-video-player__button"
              type="button"
              aria-label="Відтворити відео про ідею створення"
              aria-pressed="false"
            >
              <span class="neptune-video-player__label">
                Переглянути ідею<br />створення
              </span>
              <img
                class="neptune-play-icon"
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/play.webp"
                data-active-src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/play-active.webp"
                alt=""
                width="200"
                height="260"
                aria-hidden="true"
              />
            </div>
          </div>
          <div class="neptune-video-section__quote reveal">
              «У вогні перетоплюється залізо у сталь у боротьбі перетворюється народ у націю» <span>(Євген Коновалець)</span>
          </div>
        </div>
      </div>
    </section>

    <section class="neptune-two-values neptune-products" id="two-values">
      <div class="neptune-container">
        <div class="neptune-products__inner">
          <header class="neptune-products__header reveal">
            <h2>Р-360. ОДНА НАЗВА — ДВА ЗНАЧЕННЯ</h2>
            <p>Дві ракети Р-360 «NEPTUNE». Дві серії годинників</p>
          </header>
          <div
            class="neptune-product-carousel reveal"
            data-carousel
            aria-label="Дві серії годинників NEPTUNE"
          >
            <div
              class="neptune-product-carousel__viewport"
              data-carousel-swipe
            >
              <div class="neptune-product-carousel__track">
                <article
                  class="neptune-product-carousel__slide is-active slide--blue"
                  data-carousel-slide
                >
                  <p>
                    Ліміт кожної версії — 360 одиниць. Рівно стільки,
                    скільки кілометрів дальності в ракеті Р-360 «NEPTUNE».
                  </p>
                  <img
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-blue.webp"
                    alt="NEPTUNE Storm Blue із синім ремінцем"
                    width="590"
                    height="570"
                    loading="lazy"
                  />
                  <a
                    class="neptune-button neptune-button--dark"
                    href="https://kleynodwatches.com/watches/n-360-2/"
                  >
                    Обери свій
                  </a>
                </article>
                <div class="neptune-product-carousel__separator">
                  <img
                    class="neptune-product-carousel__separator-line"
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-separator-arrows.png"
                    alt=""
                  />
                </div>
                <article
                  class="neptune-product-carousel__slide slide--white"
                  data-carousel-slide
                >
                  <p>
                    Обмежена серія, кожен годинник несе в собі ДНК ракети, а
                    індивідуальний номер назавжди залишається за його
                    власником.
                  </p>
                  <img
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-white.webp"
                    alt="NEPTUNE Steel &amp; Fire із помаранчевим ремінцем"
                    width="590"
                    height="570"
                    loading="lazy"
                  />
                  <a
                    class="neptune-button neptune-button--dark"
                    href="https://kleynodwatches.com/watches/n-360-1/"
                  >
                    Обери свій
                  </a>
                </article>
              </div>
            </div>

            <div class="neptune-product-carousel__controls">
              <button
                class="neptune-carousel-arrow neptune-carousel-arrow--prev"
                type="button"
                data-carousel-prev
                aria-label="Попередня модель"
              ></button>
              <div
                class="neptune-carousel-dots"
                data-carousel-dots
                aria-label="Перемикач моделей"
              ></div>
              <button
                class="neptune-carousel-arrow neptune-carousel-arrow--next"
                type="button"
                data-carousel-next
                aria-label="Наступна модель"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="neptune-code neptune-scroll-scene"
      id="code"
      data-scroll-scene
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-code__inner">
          <h2 class="neptune-section-title reveal">КОД ПРИНАЛЕЖНОСТІ</h2>
          <div class="neptune-code__composition">
            <div class="neptune-code__copy neptune-text-section">
                <p>NEPTUNE by KLEYNOD — годинник із характером для дієвців: командирів, інженерів, підприємців, лідерів. Це вибір людей, які щодня працюють на результат.</p>
                <p>Саме тому NEPTUNE by KLEYNOD часто обирають як ексклюзивний подарунок — адже дарувати живу історію значно сильніше, ніж просто річ.</p>
            </div>
            <figure class="neptune-code__visual">
              <img
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/code-watch.webp"
                alt="Фрагмент світлого годинника NEPTUNE"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section
      class="neptune-element neptune-video-section small-gradient"
      id="element"
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-video-section__inner">
          <div
            class="neptune-video-player neptune-video-player--element reveal"
            data-video-player
          >
            <video
              class="neptune-video-player__media"
              preload="metadata"
              playsinline
              poster="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/neptune-video-element.webp"
            >
              <source
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/videos/neptune-product.mp4"
                type="video/mp4"
              />
            </video>
            <div
              class="neptune-video-player__button"
              type="button"
              aria-label="Відтворити відео про елементи годинника"
              aria-pressed="false"
            >
              <span class="neptune-video-player__label">
                Кожен елемент<br />важливий
              </span>
              <img
                class="neptune-play-icon"
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/play.webp"
                data-active-src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/play-active.webp"
                alt=""
                width="200"
                height="260"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="neptune-details" id="details">
      <div class="neptune-container neptune-details__inner">
        <h2 class="neptune-details__title neptune-sub-container reveal">
          ЕКСКЛЮЗИВНІСТЬ В ДЕТАЛЯХ
        </h2>
        <div
          class="neptune-details__scroller reveal"
          data-drag-scroller
          role="region"
          aria-label="Особливості годинника"
          tabindex="0"
        >
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-1.webp"
              alt="Індивідуальний номер на задній кришці"
              width="480"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Реальні номери.</h3>
              <p>
                На задній кришці годинника вигравійовано дані, яких немає у
                відкритому доступі: серійні номери тих самих двох ракет
                «NEPTUNE», що знищили ворожий флагман. Цю інформацію
                спеціально для проєкту надало КБ «ЛУЧ».
              </p>
              <p>
                Поруч нанесено індивідуальний номер вашого екземпляра
                лімітованої серії, який назавжди закріплюється за вами.
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-2.webp"
              alt="Безель із написом NEPTUNE"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>ДНК ракети.</h3>
              <p>
                Безель годинника доповнений інтегрованими вставками з
                оригінального сплаву, з якого виготовляють корпуси ракет
                Р-360 «NEPTUNE». Їхнє створення — це складна технологічна
                обробка металу, виконана в Україні на одному з підприємств
                «Укроборонпрому»
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-3.webp"
              alt="Графічний силует ракети на циферблаті"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Зашифрований символ.</h3>
              <p>
                В геометрію циферблата інтегровано графічний силует ракети
                Р-360 «NEPTUNE»..
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-4.webp"
              alt="Підсвічування стрілок та міток у темряві"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Безкомпромісна видимість</h3>
              <p>
                у найтемніші часи. Стрілки та годинникові мітки покриті
                фотолюмінесцентною фарбою Super-Luminova.
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-5.webp"
              alt="Підсвічування стрілок та міток у темряві"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Швидкоз’ємний ремінець</h3>
              <p>
                із міцного каучуку дозволяє швидко адаптувати годинник під
                ваш настрій. Це вибір на користь практичності: матеріал не
                боїться вологи і легко очищується.
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-6.webp"
              alt="Підсвічування стрілок та міток у темряві"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Швейцарське серце.</h3>
              <p>
                Всередині б’ється преміальна швейцарська механіка Sellita
                SW200-1 з автопідзаводом (26 рубінових каменів) та
                протиударним пристроєм осі балансу.
              </p>
            </div>
          </article>
          <article class="neptune-detail-card">
            <img
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-7.webp"
              alt="Підсвічування стрілок та міток у темряві"
              width="475"
              height="340"
              loading="lazy"
            />
            <div class="neptune-detail-card__copy">
              <h3>Надійне сапфірове скло</h3>
              <p>
                з антивідблисковим ефектом гарантує чітке відображення часу 
                під будь-яким кутом.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section
      class="neptune-esthetics neptune-scroll-scene"
      id="esthetics"
      data-scroll-scene
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-esthetics__inner">
          <header class="neptune-esthetics__header reveal">
            <h2>ЕСТЕТИКА СТИХІЙ</h2>
            <h3>Steel &amp; Fire (Сталь та вогонь)</h3>
            <p>
              Контраст металу та полум’я. Монохромний срібний циферблат
              доповнюють лаконічні помаранчеві елементи, що відтворюють
              впізнаваний колір ракети «NEPTUNE» та її вогняний спалах у
              момент старту.
            </p>
          </header>
          <figure
            class="neptune-esthetics__scene neptune-esthetics__scene--fire"
            data-scroll-item
          >
            <img
              class="neptune-esthetics__background"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/esthetics-fire-bg.webp"
              alt=""
              width="2816"
              height="1536"
              loading="lazy"
            />
            <img
              class="neptune-esthetics__watch"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/esthetics-fire.webp"
              alt="Годинник Steel &amp; Fire"
              width="552"
              height="914"
              loading="lazy"
            />
          </figure>
          <div class="neptune-esthetics__water-copy reveal">
            <h3>Storm Blue (Штормовий синій)</h3>
            <p>
              Глибокий магнетичний відтінок із рельєфною фактурою хвиль.
              Циферблат відтворює суворий характер Чорного моря та уособлює
              ті штормові води, які стали фінальною точкою для ворожого
              флагмана.
            </p>
          </div>
          <figure
            class="neptune-esthetics__scene neptune-esthetics__scene--water"
            data-scroll-item
          >
            <img
              class="neptune-esthetics__background"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/esthetics-water-bg.webp"
              alt=""
              width="2816"
              height="1536"
              loading="lazy"
            />
            <img
              class="neptune-esthetics__watch"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/esthetics-water.webp"
              alt="Годинник Storm Blue"
              width="558"
              height="926"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>

    <section class="neptune-collection neptune-products" id="collection">
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-products__inner">
          <header class="neptune-products__header reveal">
            <h2>КОЛЕКЦІЯ NEPTUNE</h2>
            <p>СЕРІЯ «ПОДІЇ НАЦІОНАЛЬНОГО МАСШТАБУ» ЛІМІТОВАНА СЕРІЯ</p>
          </header>
          <div
            class="neptune-product-carousel reveal"
            data-carousel
            aria-label="Колекція годинників NEPTUNE"
          >
            <div
              class="neptune-product-carousel__viewport"
              data-carousel-swipe
            >
              <div class="neptune-product-carousel__track">
                <article
                  class="neptune-product-carousel__slide is-active slide--blue"
                  data-carousel-slide
                >
                  <img
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-blue.webp"
                    alt="NEPTUNE Storm Blue"
                    width="590"
                    height="570"
                    loading="lazy"
                  />
                  <a
                    class="neptune-button neptune-button--dark"
                    href="https://kleynodwatches.com/watches/n-360-2/"
                  >
                    Обери свій
                  </a>
                </article>
                <div class="neptune-product-carousel__separator">
                  <img
                    class="neptune-product-carousel__separator-line"
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-separator-arrows.png"
                    alt=""
                  />
                </div>
                <article
                  class="neptune-product-carousel__slide slide--white"
                  data-carousel-slide
                >
                  <img
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/product-white.webp"
                    alt="NEPTUNE Steel &amp; Fire"
                    width="590"
                    height="570"
                    loading="lazy"
                  />
                  <a
                    class="neptune-button neptune-button--dark"
                    href="https://kleynodwatches.com/watches/n-360-1/"
                  >
                    Обери свій
                  </a>
                </article>
              </div>
            </div>
            <div class="neptune-product-carousel__controls">
              <button
                class="neptune-carousel-arrow neptune-carousel-arrow--prev"
                type="button"
                data-carousel-prev
                aria-label="Попередня модель"
              ></button>
              <div
                class="neptune-carousel-dots"
                data-carousel-dots
                aria-label="Перемикач моделей"
              ></div>
              <button
                class="neptune-carousel-arrow neptune-carousel-arrow--next"
                type="button"
                data-carousel-next
                aria-label="Наступна модель"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="neptune-history neptune-scroll-scene"
      id="history"
      data-scroll-scene
    >
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-history__inner">
            <h2 class="neptune-section-title reveal">ОДНА ІСТОРІЯ. ОДНА СЕРІЯ.</h2>
          <div class="neptune-history__composition">
            <figure class="neptune-history__visual">
              <img
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/detail-number.webp"
                alt="Гравіювання та індивідуальний номер на задній кришці годинника NEPTUNE"
                width="480"
                height="340"
                loading="lazy"
              />
            </figure>
            <div class="neptune-history__copy neptune-text-section">
                <p>
                    Крейсер «москва» було потоплено один раз. Саме тому годинник NEPTUNE випущено лімітованою серією. Коли останній серійний номер знайде свого власника, доступ до замовлення стане неможливим.
                </p>
                <p>
                    Жодних перевипусків. Ваш годинник із його унікальним номером — єдиний у світі. А гравіювання на зворотному боці — це ваша можливість розповісти історію, що закрита для загалу.
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="neptune-tech-details" id="tech-details">
      <div class="neptune-container">
        <div class="neptune-sub-container neptune-tech-details__inner">
          <h2 class="neptune-tech-details__title reveal">
            ТЕХНІЧНІ ДЕТАЛІ
          </h2>
          <div class="neptune-tech-details__content">
            <div
              class="neptune-accordion reveal"
              data-accordion
              data-delay="100"
            >
              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-size"
                  >
                    <span>габарити</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div class="neptune-accordion__panel" id="spec-size" hidden>
                  <p>Діаметр корпусу — 44 мм. Товщина — 13,8 мм. Lug-to-lug (довжина від вушка до вушка) — 49,5 мм </p>
                </div>
              </article>

              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-materials"
                  >
                    <span>матеріали</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div
                  class="neptune-accordion__panel"
                  id="spec-materials"
                  hidden
                >
                  <p>
                    Нержавіюча сталь 316L та вставки з оригінального сплаву
                    ракети Р-360 «NEPTUNE».
                  </p>
                </div>
              </article>

              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-movement"
                  >
                    <span>механізм</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div
                  class="neptune-accordion__panel"
                  id="spec-movement"
                  hidden
                >
                  <p>Швейцарський автоматичний механізм Sellita. Автопідзавод і запас ходу до 38 годин</p>
                </div>
              </article>

              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-dial"
                  >
                    <span>циферблат та стрілки</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div class="neptune-accordion__panel" id="spec-dial" hidden>
                  <p>
                    Рельєфний циферблат, сапфірове скло та швейцарська
                    люмінесцентна фарба Super-LumiNova.
                  </p>
                </div>
              </article>

              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-water"
                  >
                    <span>водозахист</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div
                  class="neptune-accordion__panel"
                  id="spec-water"
                  hidden
                >
                  <p>Водозахист корпусу — 10 ATM / 100 метрів.</p>
                </div>
              </article>

              <article class="neptune-accordion__item">
                <h3>
                  <div
                    class="neptune-accordion__trigger"
                    type="button"
                    aria-expanded="false"
                    aria-controls="spec-strap"
                  >
                    <span>ремінець</span>
                    <span
                      class="neptune-accordion__icon"
                      aria-hidden="true"
                    ></span>
                  </div>
                </h3>
                <div
                  class="neptune-accordion__panel"
                  id="spec-strap"
                  hidden
                >
                  <p>
                    Зносостійкий силіконовий ремінець із фірмовою застібкою.
                  </p>
                </div>
              </article>

            </div>
            <img
              class="neptune-tech-details__watch reveal"
              data-delay="180"
              src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/tech-watch.webp"
              alt="Технічне зображення годинника NEPTUNE"
              width="220"
              height="330"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="neptune-footer neptune-scroll-scene" data-scroll-scene>
    <div class="neptune-container">
      <div class="neptune-sub-container neptune-footer__inner">
        <section class="neptune-footer__made">
          <div
            class="neptune-footer__made-copy neptune-text-section reveal"
          >
            <h2>MADE IN UKRAINE</h2>
            <p>
                Ця колекція народилась в Україні, на виробництві Київського годинникового заводу. Наші майстри вручну збирають кожен годинник, продовжуючи свою тонку ювелірну роботу навіть під звуки повітряних тривог.
            </p>
          </div>
          <!--<img
            class="neptune-footer__flag"
            src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/ukraine-flag.svg"
            alt="Прапор України"
            width="125"
            height="155"
            loading="lazy"
          />-->
        </section>
        <div
          class="neptune-footer__workshop reveal"
          data-carousel
          data-carousel-mode="single"
          data-carousel-label="фото майстерні"
          role="region"
          aria-roledescription="карусель"
          aria-label="Майстерня KLEYNOD"
        >
          <div
            class="neptune-footer__workshop-viewport"
            data-carousel-swipe
          >
            <div class="neptune-footer__workshop-track">
                <figure
                  class="neptune-footer__workshop-slide is-active"
                  data-carousel-slide
                >
                  <img
                    src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-0.webp"
                    alt="Майстер за робочим столом у майстерні KLEYNOD"
                    loading="lazy"
                  />
                </figure>
              <figure
                class="neptune-footer__workshop-slide is-active"
                data-carousel-slide
              >
                <img
                  src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-1.webp"
                  alt="Майстер за робочим столом у майстерні KLEYNOD"
                  loading="lazy"
                />
              </figure>
              <figure
                class="neptune-footer__workshop-slide"
                data-carousel-slide
              >
                <img
                  src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-2.webp"
                  alt="Майстер за робочим столом у майстерні KLEYNOD"
                  loading="lazy"
                />
              </figure>
              <figure
                class="neptune-footer__workshop-slide"
                data-carousel-slide
              >
                <img
                  src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-3.webp"
                  alt="Майстер за робочим столом у майстерні KLEYNOD"
                  loading="lazy"
                />
              </figure>
              <figure
                class="neptune-footer__workshop-slide"
                data-carousel-slide
              >
                <img
                  src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-4.webp"
                  alt="Майстер за робочим столом у майстерні KLEYNOD"
                  loading="lazy"
                />
              </figure>
              <figure
                class="neptune-footer__workshop-slide"
                data-carousel-slide
              >
                <img
                  src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/workshop-5.webp"
                  alt="Майстер за робочим столом у майстерні KLEYNOD"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
          <div
            class="neptune-carousel-dots neptune-footer__workshop-dots"
            data-carousel-dots
            aria-label="Перемикач фотографій майстерні"
          ></div>
        </div>
        <section class="neptune-footer__collaboration reveal">
            <h2>ОФІЦІЙНА КОЛАБОРАЦІЯ: СОЮЗ ІНЖЕНЕРІЇ ТА ГОДИННИКАРСТВА</h2>
            <p>KLEYNOD by NEPTUNE — годинниковий проект, створений у прямому офіційному партнерстві з Державним Київським конструкторським бюро «Луч» та АТ «Укроборонпром».</p>
            <p>
                Ця співпраця — матеріальний доказ того, як годинникове мистецтво поєднується з технологіями українського оборонного комплексу. ТМ «NEPTUNE» та логотип «КБ ЛУЧ»
                використовуються на основі Субліцензійного договору про використання обʼєктів права інтелектуальної власності №01/08/25-Н-К від 01 серпня 2025
            </p>
            <p>Носити цей годинник — означає тримати поруч нагадування: українська перемога має конкретні дати, назви, імена, і вони вже назавжди вписані в історію.</p>
        </section>
      </div>
    </div>
  </footer>

</div>
