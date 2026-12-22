# Steam Classic 09

A Millennium theme that gives the current Steam client its flat olive 2008-2009 look.
The goal is a total overhaul from the modern look to the older 2008-2009 steam client look.

![Steam Classic 09 library](preview.png)

## Install
1. Copy the `steam-classic-09` folder into `Steam/millenium/themes/`.
2. In Steam, open Millennium's Themes page and select **Steam Classic 09**.
3. Allow JavaScript for the theme if asked. It adds the News / Friends / Servers / Settings / Support dock and your account name in the title bar. Everything else is CSS.

## Store product pages
Game pages use a three-column 2008-2009 layout. `webkit.js` adds the search box and Browse Games column and hides the modern store menu. If the script is off, the menu stays and the rest still works.

![Store product page](product_page_prev.png)

## Store front page
The 2009 front page (browse links, rotating featured game, release tabs, spotlight, news, trailers and demos) is built by `webkit.js` from the store's own feeds.
"Modern store page" at the bottom left switches to the normal page for sales and events. If the feeds fail or
JavaScript is off, the normal page is shown.

![Store front page](store_page_prev.png)

## Community pages
Your games list and the achievement pages are restyled by `webkit.js`: it turns Steam's blue into the theme's
greys and finds game rows and achievements by their pictures, so it keeps working when Steam renames classes.

## Options
- **Library layout**: *Classic list* (full-width Games / Status table, no side panel) or *Split view* (list plus game pages).
  In Classic list: click selects, double-click plays or installs, right-click opens the game menu.
- **Skin colour**: *Olive* or *Black*.
- Individual colours are in `colors.css`.

## After a Steam update
The client's class names are generated. If an update renames them, parts of the theme revert to the stock look until the selectors are updated.
