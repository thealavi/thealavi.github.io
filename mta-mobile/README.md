# MTA Mobile

A zero-cost static first version of an Android-friendly MTA server browser UI.

## Deploy to GitHub Pages
1. Copy the `mta-mobile` folder into the root of `thealavi.github.io`.
2. Commit and push the changes to the `main` branch.
3. In repository Settings → Pages, select **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Open `https://thealavi.github.io/mta-mobile/`.

## Current scope
- Responsive mobile-first UI
- Add and remove server entries
- Search saved servers
- Favorite servers
- Saves entries in the current browser/device using localStorage
- Basic offline caching (PWA)

## Not implemented yet
- Public MTA server directory
- Live online/offline and player-count queries
- Launching the MTA game client
- APK packaging

The UI intentionally labels server status as **STATUS UNKNOWN** until a reliable MTA-compatible query source is integrated. GitHub Pages is static hosting and does not execute PHP.
