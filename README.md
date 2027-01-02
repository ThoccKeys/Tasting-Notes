# Tasting Notes: Your Caffeine Companion

A coffee recipe notebook that runs in the browser. Pick a brewer, grinder and bean, then follow a timed guide that tells you what the scale should read.

- 32 recipes for AeroPress, Hario Switch (01, 02 and 03), Hario V60 (01 and 02), French press, cold brew, moka pot and espresso, plus a builder for your own
- Show recipes and drinks only for the brewers you own
- A drinks book, from cortado to sea salt latte, for an espresso machine or a short strong brew from an AeroPress, moka pot or French press
- Starting settings for 18 grinders, or add your own
- A grind size chart for your own grinder, with the size to use marked
- How much coffee is left in each bag, with a warning when one brew remains
- Coffee, water and ratio that move together, or separately if you prefer
- A baseline grind for each bean from its roast, process, variety, altitude, tasting notes and age
- A scanner that fills in a bean from a picture you take of the label or from photos of the bag. It recognises tasting notes, varieties and processes even when the label has no headings, and uses the common name for each. Pictures are read on the device and not kept
- Cleaning reminders for espresso machines and grinders, by uses or days
- Your last setting ready for the next brew, with a suggestion for taste (sour, flat, balanced or bitter) and bean age. After a brew you can correct the grind you used and set the next one yourself
- Grind history for every brewer and grinder
- Favourites, a tasting journal and a nook with your own tools on a pegboard, plus a drink menu you can open
- A window view that follows your time of day and weather
- Settings for units, font style, text size, contrast, countdown, spoken steps and more
- Works offline and installs like an app

It is plain HTML, CSS and JavaScript. There is no database, no account and no build step.

## Put it online

In the repository settings, open **Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

To try it on your own computer: `python3 -m http.server`, then open `http://localhost:8000`.

## Where data is kept

Everything a visitor saves stays in that browser on that device. **Save, move or install** in the app downloads a backup file and loads one on another device.

## Preloaded profiles

A file in `profiles/` is a set of data that ships with the site. Open the site once with its name and that device remembers it:

    https://<you>.github.io/<repo>/?profile=me

- To update a profile, download a backup in the app and save it over `profiles/me.json`.
- New items are added on the next visit. Items changed or deleted on that device are left alone.
- To add someone else, save their backup as `profiles/their-name.json`.
- To stop using a profile on a device, open the site with `?profile=none`.

Profile files are as public as the site, so check a backup before you add it. It includes journal notes, bean notes and the place set for the weather.

## How grind sizes are worked out

All of this is in `grind.js`. Every grinder is placed on one micron scale using the ranges from [Honest Coffee Guide](https://honestcoffeeguide.com/), so a size can move between grinders. A bean's details then shift the recipe's size by a few percent. Whether each detail means finer or coarser follows published guidance, such as [Counter Culture on roast, variety and elevation](https://counterculturecoffee.com/blogs/counter-culture-coffee/coffee-basics-grind-size). The amounts are this app's own starting estimates, and taste feedback takes over after the first brew.

## Cleaning reminders

The intervals and their sources are in `care.js`. Reminders show inside the app. The site has no server, so it cannot send notifications.

## Changing the app

After editing any app file, run `node tools/stamp.mjs`. It gives the offline copy a new version so visitors get the update. Changes in `profiles/` do not need it.

## Credits

Recipes link to their sources in the app. Hand grinder starting points follow the ranges published by [Honest Coffee Guide](https://honestcoffeeguide.com/). The bag scanner uses [Tesseract.js](https://github.com/naptha/tesseract.js) and its English data (Apache 2.0), kept in `scan/`. Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0), free for non-commercial use. Fonts are Fraunces, Plus Jakarta Sans and JetBrains Mono, Atkinson Hyperlegible under the SIL Open Font License, with licences in `fonts/`.
