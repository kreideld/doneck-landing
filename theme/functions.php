<?php

// Donechyna Category Styles
function enqueue_donechyna_category_styles()
{
    if (is_product_category("donechyna")) {

        $dir  = "/assets/donechyna/css";
        $base = get_stylesheet_directory() . $dir;
        $uri  = get_stylesheet_directory_uri() . $dir;

        // Частини окремими <link> з версією filemtime(): кожен файл скидає
        // свій кеш сам при заливці. styles.css (лише @import) не підключаємо —
        // версія на entry не скидає кеш імпортованих частин.
        $parts = [
            "00-reset.css",
            "10-tokens.css",
            "20-base.css",
            "30-layout.css",
            "40-components.css",
        ];

        $prev = [];
        foreach ($parts as $i => $file) {
            $handle = "donechyna-css-" . $i;
            $path   = "$base/$file";

            wp_enqueue_style(
                $handle,
                "$uri/$file",
                $prev, // ланцюжок залежностей зберігає порядок як в @import
                file_exists($path) ? (string) filemtime($path) : "1.0.0"
            );

            $prev = [$handle];
        }
    }
}
add_action("wp_enqueue_scripts", "enqueue_donechyna_category_styles", 99);

// Donechyna Category Scripts
function enqueue_donechyna_category_scripts()
{
    if (is_product_category("donechyna")) {
        $path = get_stylesheet_directory() . "/assets/donechyna/js/main.js";
        wp_enqueue_script(
            "donechyna-script",
            get_stylesheet_directory_uri() . "/assets/donechyna/js/main.js",
            [],
            file_exists($path) ? (string) filemtime($path) : "1.0.1",
            true
        );
    }
}
add_action("wp_enqueue_scripts", "enqueue_donechyna_category_scripts", 99);

?>
