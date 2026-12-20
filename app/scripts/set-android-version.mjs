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
if (!/versionCode\\s+\\d+/.test(gradle) || !/versionName\\s+["'][^"']+["']/.test(gradle)) {
  throw new Error('Could not find Android defaultConfig versionCode and versionName.');
}
gradle = gradle.replace(/versionCode\\s+\\d+/, 'versionCode ' + versionCode);
gradle = gradle.replace(/versionName\\s+["'][^"']+["']/, 'versionName "' + pkg.version + '"');
await writeFile(gradlePath, gradle);
console.log('Android version set to ' + pkg.version + ' (versionCode ' + versionCode + ').');
