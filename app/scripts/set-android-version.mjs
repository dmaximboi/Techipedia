import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const parts = String(pkg.version || '').split('.').map(value => Number.parseInt(value, 10));
if (parts.length < 3 || parts.some(value => !Number.isInteger(value) || value < 0 || value > 999)) {
  throw new Error('app/package.json must use a numeric major.minor.patch version.');
}
const [major, minor, patch] = parts;
const versionCode = major * 1_000_000 + minor * 1_000 + patch;
const gradlePath = resolve(root, 'android/app/build.gradle');
let gradle = await readFile(gradlePath, 'utf8');
if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+["'][^"']+["']/.test(gradle)) {
  throw new Error('Could not find Android defaultConfig versionCode and versionName.');
}
gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode ' + versionCode);
gradle = gradle.replace(/versionName\s+["'][^"']+["']/, 'versionName "' + pkg.version + '"');

const storeFile = process.env.ANDROID_KEYSTORE_PATH;
const storePassword = process.env.ANDROID_KEYSTORE_PASSWORD;
const keyAlias = process.env.ANDROID_KEY_ALIAS;
const keyPassword = process.env.ANDROID_KEY_PASSWORD;
if (storeFile && storePassword && keyAlias && keyPassword) {
  // Configure the release signing entry even when Capacitor has already
  // generated a signingConfigs block containing only its debug config.
  // maybeCreate makes this safe if the script is run more than once.
  gradle += `

// Techipedia persistent release signing (injected by set-android-version.mjs).
android {
    signingConfigs {
        maybeCreate("release").with {
            storeFile = file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias = System.getenv("ANDROID_KEY_ALIAS")
            keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.getByName("release")
        }
    }
}
`;
  console.log('Persistent Android release signing configured.');
} else {
  throw new Error('Release signing requires ANDROID_KEYSTORE_PATH, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS and ANDROID_KEY_PASSWORD. Refusing to create an unsigned/debug release.');
}
await writeFile(gradlePath, gradle);
console.log('Android version set to ' + pkg.version + ' (versionCode ' + versionCode + ').');
