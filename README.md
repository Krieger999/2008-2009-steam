# Steam Classic 09

A Millennium theme that gives the current Steam client its flat olive 2008-2009 look.
Built against client build 11347972.

## Install
1. Copy the `steam-classic-09` folder into `Steam/steamui/skins/`.
2. In Steam, open Millennium's Themes page and select **Steam Classic 09**.
3. Allow JavaScript for the theme if asked. It adds the News / Friends / Servers / Settings / Support
   dock and your account name in the title bar. Everything else is CSS.

## Store product pages
Game pages use a three-column 2008-2009 layout. `webkit.js` adds the search box and Browse Games column
and hides the modern store menu. If the script is off, the menu stays and the rest still works.

## Store front page
The 2009 front page (browse links, rotating featured game, release tabs, spotlight, news, trailers and demos) is built by `webkit.js` from the store's own feeds.
"Modern store page" at the bottom right switches to the normal page for sales and events. If the feeds fail or
JavaScript is off, the normal page is shown.

## Community pages
Your games list and the achievement pages are restyled by `webkit.js`: it turns Steam's blue into the theme's
greys and finds game rows and achievements by their pictures, so it keeps working when Steam renames classes.

## Options
- **Library layout**: *Classic list* (full-width Games / Status table, no side panel) or *Split view* (list plus game pages).
  In Classic list: click selects, double-click plays or installs, right-click opens the game menu.
- **Skin colour**: *Olive* or *Black*.
- Individual colours are in `colors.css`.

Status text is English. To translate it, add this to `colors.css`:
`:root{--o9-col-status:"Status";--o9-ready:"...";--o9-stream:"...";--o9-not-installed:"..."}`

## After a Steam update
The client's class names are generated. If an update renames them, parts of the theme revert to
the stock look until the selectors are updated.

Icons are original drawings. No Valve artwork is included. Not affiliated with Valve.
