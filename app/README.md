# Techipedia app

A monochrome, offline-first technology dictionary built with HTML, CSS and vanilla JavaScript.

## Run locally

Serve this folder over HTTP; service workers do not work reliably from file URLs.

    cd app
    npx serve web

## Dictionary content and Android packaging

The base dictionary is `app/data/words.json`, with 1,100 additional entries in `app/data/words-extra.json` and acronym expansions in `app/data/acronym-overrides.json`. The web application loads the matching files from `app/web/data/`. Keep the base, supplemental and override files in sync; the app combines them into 2,500 searchable entries.

Capacitor uses `webDir: "web"`, so the web dataset is the content that is copied into the native Android project. After changing dictionary content, synchronise the native project and rebuild the Android artefact:

    cd app
    npm install
    npx cap sync android
    npx cap open android

Then build and test a signed Android App Bundle (AAB) in Android Studio. A source change in `app/web/data/words.json` does not update an already-built APK or AAB by itself. Keep the application ID `com.techipedia.app` stable after the first Play Store release.

The 600 entries added in this update are marked `draft` and include expanded explanations, worked conceptual examples, use cases, limitations, learning notes and references. and need editorial and reference review before they are treated as approved content. The current app loader does not filter entries by status, so do not assume draft entries are hidden from the interface.

## Offline behaviour

The service worker caches the application shell and dictionary dataset. Its cache version must be incremented when packaged web assets change so existing web installations replace stale cached content. Bookmarks, recent terms and preferences are stored in IndexedDB on the device. The first launch needs a connection to cache the app; after that, cached files can be used offline.

## Daily word notification — current limitation

The notification toggle requests browser notification permission and displays the daily word the first time the app is opened on a new day. Browsers and service workers do not provide a reliable general-purpose way to schedule recurring local notifications while a static web app is completely closed. A true scheduled Android reminder needs a native local-notifications integration and Android notification permission handling. Do not advertise closed-app scheduled notifications until that integration is implemented and tested on a physical device.

## Support link

The public web interface links to the server-side `/api/support` redirect. The Bachs checkout destination is configured in Vercel as the sensitive `TECHIPEDIA_SUPPORT_URL` environment variable; it should not be placed in the public web configuration or committed to Git.

## Native launcher icon

The supplied 512×512 T artwork is stored at `web/assets/techipedia-icon.png` and is used for the in-app brand mark, favicon, notification icon and web-app icon. Android's launcher icon is a separate native resource: generate the Android mipmap/adaptive-icon assets from this same PNG before creating the Play Store AAB. Verify adaptive-icon safe areas and the actual launcher icon on a physical Android device.
