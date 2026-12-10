<?php
if (!defined("ABSPATH")) {
    exit();
} ?>



<div class="doneck-category-page">
  <header class="doneck-header" id="siteHeader">
    <video class="doneck-hero__video" autoplay muted loop playsinline preload="metadata" poster="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/header-video-placeholder-horizontal.webp" aria-hidden="true">
        <source src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/videos/doneck-hero.mp4" type='video/mp4; codecs="hvc1"' />
        <source src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/videos/doneck-hero-h264.mp4" type='video/mp4; codecs="avc1.640028"' />
        <!--<source src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/videos/header-vertical.mp4" type="video/mp4" />-->
    </video>
    <div class="doneck-hero__shade" aria-hidden="true"></div>
    <div class="doneck-container doneck-hero__content">
      <div class="doneck-hero" id="hero">
        <div class="doneck-hero__brand-line">
          <img class="doneck-hero__logo" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/logo.webp" alt="DONECK" width="358" height="42" fetchpriority="high" />
        </div>
        <!--<div class="doneck-hero__message" data-parallax="layer">
          <img class="doneck-hero__brand reveal" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/header-brand.webp" alt="DONECK by Kleynod" loading="lazy" />
          <h1 class="doneck-hero__title reveal" data-delay="180">Українська сила. Вражаюча точність</h1>
        </div>-->
      </div>
    </div>
  </header>

  <main class="doneck-main">

  <!--Орнамент як дороговказ-->
  <section class="doneck-ornament doneck-section-bottom-line" id="ornament">
       <div class="doneck-container">
           <div class="doneck-sub-container doneck-heritage__inner">
             <h2 class="doneck-section-title reveal">Орнамент як дороговказ</h2>
              <div class="doneck-ornament__composition" data-scroll-item data-ornament-flight>
                  <div class="doneck-ornament__stage" aria-hidden="true">
                      <span class="doneck-ornament__anchor doneck-ornament__anchor--start" data-ornament-anchor="start" aria-hidden="true">
                          <img class="doneck-ornament__logo" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-ornament-bg-shadow-logo.webp" alt="" width="273" height="273" loading="lazy" decoding="async" data-ornament-logo />
                      </span>
                  </div>
                  <div class="doneck-ornament__composition-left">
                      <div class="doneck-ornament__composition-left-inner">
                          <img class="doneck-ornament__composition-watch" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-ornament-watch.webp" alt="Годинник DONECK з орнаментом стели «Донецька область»" width="774" height="1112" loading="lazy" decoding="async" />
                          <span class="doneck-ornament__anchor doneck-ornament__anchor--end" data-ornament-anchor="end" aria-hidden="true"></span>
                      </div>
                  </div>
                  <div class="doneck-ornament__composition-right reveal reveal--right" data-delay="160">
                      <p>Стела «Донецька область» стоїть на в'їзді в Донецький регіон. Для тисяч людей вона була першим знаком: дім уже близько.</p>
                      <p>Її орнамент ми перенесли на циферблат. Ті самі лінії, що зустрічали вас на дорозі, тепер щодня перед очима, як нагадування: «Дім — завжди поруч»</p>
                  </div>

              </div>
           </div>
       </div>
  </section>
  <!--/ Орнамент як дороговказ-->


    <!-- Час гартує пам'ять -->
    <section class="doneck-time" id="time">
      <div class="doneck-container">
        <div class="doneck-time__inner">
          <div class="doneck-time__headline reveal">
            <div class="doneck-time__header-icon">
              <h2>
                <span>Час гартує </span>
                <span>пам'ять</span>
              </h2>
              <!--<img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-time-logo.webp" alt="ДОНЕЧЧИНА - Час гартує пам'ять" width="140" height="140" loading="lazy" />-->
            </div>
            <p>Як метал стає міцним? Його розпікають у вогні й остуджують. Знову і знову. Ковалі називають це гартуванням.</p>
            <p>З пам'яттю так само. Роки не стирають пам’ять про дім. Дорогу на схід. Степ до самого обрію. Терикони. Двір, де на тебе чекали.</p>
          </div>
          <div class="doneck-time__facts reveal reveal--right" data-delay="240">
              <figure class="doneck-time__icon-logo doneck-mosaic" data-mosaic data-mosaic-reversible data-mosaic-vector="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" aria-hidden="true">
                <noscript>
                  <img class="doneck-mosaic__fallback" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" alt="" width="672" height="666" loading="lazy" />
                </noscript>
              </figure>
            <figure class="doneck-time__fact">
              <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-time.webp" alt="" width="940" height="1162" loading="lazy" decoding="async" />
              <figcaption>
                Амбасадоркою проєкту стала <strong>Валерія «Нава» Суботіна </strong> — українська журналістка, письменниця та ветеранка родом із Донеччини. Вона захищала Маріуполь під час російської облоги, була в пресслужбі «Азову» на «Азовсталі» та провела майже рік у російському полоні.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
    <!-- /Час гартує пам'ять -->


    <!-- Збережена спадщина — Донеччина -->
    <section class="doneck-heritage doneck-section-bottom-line doneck-scroll-scene" id="code" data-scroll-scene>
      <div class="doneck-container">
        <div class="doneck-sub-container doneck-heritage__inner">
          <h2 class="doneck-section-title reveal">Збережена спадщина — Донеччина</h2>
          <h3 class="doneck-section-sub-title reveal reveal--soft" data-delay="160">час гартує пам'ять</h3>
          <div class="doneck-heritage__composition">
              <div class="doneck-heritage__composition-item item-1">
                  <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-valeria-1.webp" alt="Валерія «Нава» Суботіна — амбасадорка проєкту" width="940" height="1162" loading="lazy" decoding="async" />
              </div>
              <div class="doneck-heritage__composition-item item-2">
                  <p class="reveal reveal--soft"><strong>Лімітована колекція. <br/>
                  300 годинників. </strong></p>
                  <p class="reveal reveal--soft" data-delay="150">Кожен годинник — це частинка дому, яку можна взяти із собою.</p>
              </div>
              <div class="doneck-heritage__composition-item item-3">
                  <figure class="doneck-heritage__ornament doneck-mosaic" data-mosaic data-mosaic-reversible data-mosaic-vector="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" aria-hidden="true">
                    <noscript>
                      <img class="doneck-mosaic__fallback" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" alt="" width="672" height="666" loading="lazy" />
                    </noscript>
                  </figure>
                  <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-watch-3.webp" alt="Годинник Kleynod «Донеччина — Збережена спадщина» на сірому шкіряному ремінці" width="668" height="1038" loading="lazy" decoding="async" />
                  <a class="doneck-buy-btn" href="/watches/kd-135-524-donechchyna-zberezhena-spadshhyna/">купити</a>
              </div>
          </div>
        </div>
      </div>
    </section>
    <section class="doneck-heritage doneck-section-bottom-line doneck-scroll-scene" id="code-2" data-scroll-scene>
      <div class="doneck-container">
        <div class="doneck-sub-container doneck-heritage__inner">
          <div class="doneck-heritage__composition">
              <div class="doneck-heritage__composition-item item-3">
                  <figure class="doneck-heritage__ornament doneck-mosaic" data-mosaic data-mosaic-reversible data-mosaic-vector="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" aria-hidden="true">
                    <noscript>
                      <img class="doneck-mosaic__fallback" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" alt="" width="672" height="666" loading="lazy" />
                    </noscript>
                  </figure>
                  <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-watch-4.webp" alt="Годинник Kleynod «Донеччина — Збережена спадщина» на сталевому міланському браслеті" width="668" height="1008" loading="lazy" decoding="async" />
                  <a class="doneck-buy-btn" href="/watches/kd-235-524-donechchyna-zberezhena-spadshhyna/">купити</a>
              </div>
              <div class="doneck-heritage__composition-item item-2">
                  <p class="reveal reveal--soft"><strong>Лімітована колекція. <br/>
                  300 годинників. </strong></p>
                  <p class="reveal reveal--soft" data-delay="150">Він нагадує: дім завжди поруч. Донецьк — це Україна.</p>
              </div>
              <div class="doneck-heritage__composition-item item-1">
                  <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-valeria-2.webp" alt="Валерія «Нава» Суботіна — амбасадорка проєкту" width="940" height="1162" loading="lazy" decoding="async" />
              </div>
          </div>
        </div>
      </div>
    </section>
    <!-- /Збережена спадщина — Донеччина -->

    <!-- Пальма Мерцалова - palm -->
    <section class="doneck-palm doneck-section-bottom-line doneck-scroll-scene" id="history" data-scroll-scene>
      <div class="doneck-container">
        <div class="doneck-sub-container doneck-palm__inner">
          <h3 class="doneck-section-sub-title reveal">Пальма Мерцалова</h3>
          <div class="doneck-palm__composition">
            <figure class="doneck-palm__visual">
              <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-palm.webp" alt="Гравіювання та індивідуальний номер на задній кришці годинника DONECK" width="1044" height="808" loading="lazy" decoding="async" />
            </figure>
            <div class="doneck-palm__copy doneck-text-section">
              <p class="reveal reveal--soft">Найдорожче носимо найближче.</p>
              <p class="reveal reveal--soft" data-delay="120">Кована пальма — символ Донеччини, який упізнає кожен, хто звідти.</p>
              <p class="reveal reveal--soft" data-delay="240">Ми розмістили її на задній кришці. Там годинник торкається зап'ястя.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- / Вiдео - Кожен Елемент Важливий -->

    <!-- Кожен Елемент Важливий -->
    <section class="doneck-element doneck-video-section doneck-section-bottom-line small-gradient" id="element">
      <div class="doneck-container">
        <div class="doneck-sub-container doneck-video-section__inner">
          <div class="doneck-video-player doneck-video-player--element reveal" data-video-player>
            <video class="doneck-video-player__media" preload="metadata" playsinline poster="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-predmet-placeholder.webp">
                <source src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/videos/doneck-predmet.mp4" type='video/mp4; codecs="hvc1"' />
                <source src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/videos/doneck-predmet-h264.mp4" type='video/mp4; codecs="avc1.640028"' />
            </video>
            <button class="doneck-video-player__button" type="button" aria-label="Відтворити відео про елементи годинника" aria-pressed="false">
              <span class="doneck-video-player__label"> Кожен Елемент Важливий </span>
              <img class="doneck-play-icon" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/play.webp" data-active-src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/play-active.webp" alt="" width="300" height="390" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
    <!-- /Кожен Елемент Важливий -->



    <!-- Дорога додому -->
    <section class="doneck-details" id="details">
      <div class="doneck-container doneck-details__inner">
        <h2 class="doneck-details__title doneck-sub-container reveal">Дорога додому</h2>
        <div class="doneck-details__wrapper reveal" data-drag-scroller role="region" aria-label="Особливості годинника" tabindex="0">
          <article class="doneck-detail-card">
            <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/detail-1.webp" alt="Індивідуальний номер на задній кришці" width="914" height="648" loading="lazy" decoding="async" />
            <div class="doneck-detail-card__copy">
              <p>У багатьох із нас є те саме фото. Позаду — стела «Донецька область». Попереду — дім.</p>
              <p>Хтось фотографувався тут, повертаючись із навчання. Хтось — коли віз дітей на літо до бабусі. Хтось уперше їхав на схід, а хтось прощався перед довгою розлукою.</p>
            </div>
          </article>
          <article class="doneck-detail-card">
            <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/detail-2.webp" alt="Безель із написом DONECK" width="914" height="648" loading="lazy" decoding="async" />
            <div class="doneck-detail-card__copy">
              <p>Одна стела — тисячі історій. І в кожній вона означала одне: ти майже вдома.</p>
              <p>Сьогодні до неї не доїхати. Але дорога нікуди не зникла. Вона живе в пам'яті — і тепер у годиннику, який можна взяти із собою, куди б не завів шлях.</p>
            </div>
          </article>
          <article class="doneck-detail-card">
            <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/detail-3.webp" alt="Графічний силует ракети на циферблаті" width="914" height="648" loading="lazy" decoding="async" />
            <div class="doneck-detail-card__copy">
              <p>Цей годинник — спосіб тримати дім поруч: на зап'ясті, щодня, у кожній хвилині.</p>
            </div>
          </article>


        </div>
        <!-- Декоративний орнамент у правому нижньому куті секції:
             оборотна мозаїка — розбирається при виході з екрана
             і збирається знову при поверненні -->
        <figure class="doneck-details__ornament doneck-mosaic" data-mosaic data-mosaic-reversible data-mosaic-vector="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" aria-hidden="true">
          <noscript>
            <img class="doneck-mosaic__fallback" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-vyshyvanka.svg" alt="" width="672" height="666" loading="lazy" />
          </noscript>
        </figure>
      </div>
    </section>
    <!-- /Вiдео - Моя Донеччина. Моя історія doneck-heritage-footer --->

    <section class="doneck-esthetics doneck-scroll-scene" id="esthetics" data-scroll-scene>
      <div class="doneck-container">
        <div class="doneck-sub-container doneck-esthetics__inner">
          <header class="doneck-esthetics__header">
            <h2 class="reveal">Збережена спадщина</h2>
            <h3 class="reveal reveal--soft" data-delay="140">Час гартує пам'ять</h3>
            <p class="reveal reveal--soft" data-delay="280">Спадщина — це передусім образи, що живуть у пам'яті. Стела «Донецька область». Пальма Мерцалова. Донецьк, шахти, степ. Візуальний код регіону, який упізнаєш без підпису.</p>
          </header>
          <figure class="doneck-esthetics__scene doneck-esthetics__scene--fire" data-scroll-item>
            <img class="doneck-esthetics__background" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-footer-bg.webp" alt="Час гартує пам'ять" width="2860" height="1986" loading="lazy" decoding="async" />
            <div class="doneck-esthetics__watch">
                <img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/donechyna/images/doneck-heritage-footer.webp" alt="Годинник колекції «Донеччина — Збережена спадщина»" width="964" height="670" loading="lazy" decoding="async" />
                <a class="doneck-buy-btn" href="/watches/kd-135-524-donechchyna-zberezhena-spadshhyna/">купити</a>
            </div>

          </figure>

        </div>
      </div>
    </section>

    <!-- DEPRICATED -->


  </main>

</div>
