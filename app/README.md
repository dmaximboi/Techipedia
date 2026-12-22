# Techipedia app

A monochrome, offline-first technology dictionary built with HTML, CSS and vanilla JavaScript.

## Run locally

Serve this folder over HTTP; service workers do not work reliably from file URLs.

    cd app
    npx serve web

## Android packaging

Install dependencies, add Android once, then synchronise the web assets:

    npm install
    npx cap add android
    npx cap sync android
    npx cap open android

Build a signed Android App Bundle (AAB) in Android Studio for Google Play. Keep the application ID com.techipedia.app stable after the first Play Store release.

## Offline behaviour

The service worker caches the application shell and starter dictionary dataset. Bookmarks, recent terms and preferences are stored in IndexedDB on the device. The first launch needs a connection to cache the app; after that, cached files can be used offline.

## Daily word notification — current limitation

The notification toggle requests browser notification permission and displays the daily word the first time the app is opened on a new day. Browsers and service workers do not provide a reliable general-purpose way to schedule recurring local notifications while a static web app is completely closed. A true scheduled Android reminder needs a native local-notifications integration and Android notification permission handling. Do not advertise closed-app scheduled notifications until that integration is implemented and tested on a physical device.

## Support link

Set `window.TECHIPEDIA_SUPPORT_URL` in `web/support-config.js` to the public Bachs checkout or payment-link URL. The same configuration is used by the website and the Capacitor web bundle. The support link stays hidden until a valid HTTPS payment URL is configured.

## Dictionary content

The current app dataset is a small starter collection, not the 100,000-word corpus. New entries should follow the JSON schema in the parent schema folder, be reviewed against the editorial standards and have trustworthy references. Do not bulk-generate unverified definitions to inflate the word count.


## Native launcher icon

The supplied 512×512 T artwork is stored at web/assets/techipedia-icon.png and is used for the in-app brand mark, favicon, notification icon and web-app icon. Android's launcher icon is a separate native resource: generate the Android mipmap/adaptive-icon assets from this same PNG before creating the Play Store AAB. Verify adaptive-icon safe areas and the actual launcher icon on a physical Android device.
