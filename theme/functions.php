<?php

// Neptune Category Styles
function enqueue_neptune_category_styles()
{
    if (is_product_category("npetune")) {

        wp_dequeue_style( 'elementor-frontend' );
        wp_deregister_style( 'elementor-frontend' );
        wp_dequeue_style( 'elementor-global' );
        wp_deregister_style( 'elementor-global' );
        wp_dequeue_style( 'elementor-icons' );
        wp_deregister_style( 'elementor-icons' );
        wp_dequeue_style( 'elementor-pro' );
        wp_deregister_style( 'elementor-pro' );

        wp_enqueue_style("neptune-styles", get_stylesheet_directory_uri() . "/assets/css/styles.css", [], "1.0.0");
    }
}
add_action("wp_enqueue_scripts", "enqueue_neptune_category_styles",999);

// Donechyna Category Styles
function enqueue_donechyna_category_styles()
{
    if (is_product_category("donechyna")) {

        wp_dequeue_style( 'elementor-frontend' );
        wp_deregister_style( 'elementor-frontend' );
        wp_dequeue_style( 'elementor-global' );
        wp_deregister_style( 'elementor-global' );
        wp_dequeue_style( 'elementor-icons' );
        wp_deregister_style( 'elementor-icons' );
        wp_dequeue_style( 'elementor-pro' );
        wp_deregister_style( 'elementor-pro' );

        // Версія за mtime: повернені відвідувачі та CDN не мають отримувати
        // старі CSS/JS під новим HTML — інакше орнаменти-мозаїки лишаться
        // порожніми (розмітка є, а збірка прийти не змогла).
        $styles_path = get_stylesheet_directory() . "/assets/css/donechyna/styles.css";
        $styles_ver = file_exists($styles_path) ? (string) filemtime($styles_path) : "1.0.0";

        wp_enqueue_style("donechyna-styles", get_stylesheet_directory_uri() . "/assets/css/donechyna/styles.css", [], $styles_ver);
    }
}
add_action("wp_enqueue_scripts", "enqueue_donechyna_category_styles",999);

// Neptune Category Scripts
function enqueue_neptune_category_scripts()
{
    if (is_product_category("npetune")) {
        wp_enqueue_script(
            "neptune-script",
            get_stylesheet_directory_uri() . "/assets/js/main.js",
            [],
            "1.0.0",
            true,
        );
    }
}
add_action("wp_enqueue_scripts", "enqueue_neptune_category_scripts");

// Donechyna Category Scripts
function enqueue_donechyna_category_scripts()
{
    if (is_product_category("donechyna")) {
        $script_path = get_stylesheet_directory() . "/assets/js/donechyna/main.js";
        $script_ver = file_exists($script_path) ? (string) filemtime($script_path) : "1.0.0";

        wp_enqueue_script(
            "donechyna-script",
            get_stylesheet_directory_uri() . "/assets/js/donechyna/main.js",
            [],
            $script_ver,
            true,
        );
    }
}
add_action("wp_enqueue_scripts", "enqueue_donechyna_category_scripts");

?>
