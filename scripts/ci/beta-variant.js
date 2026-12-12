// CI on the beta branch: create a separately installable LYNE Beta app.
// Keep version 1.4.0 while using a separate bundle ID, scheme, and beta update channel.
// Native assets and package identifiers are prepared before the iOS and Android CI builds.
const fs = require('fs');
const VERSION = '1.4.0';
const j = JSON.parse(fs.readFileSync('app.json', 'utf8'));
const e = j.expo;
e.name = 'LYNE Beta';
e.version = VERSION;
e.runtimeVersion = VERSION;
e.scheme = 'lyne-beta';
e.icon = './assets/beta/icon.png';
e.ios.bundleIdentifier = 'com.sixseriess.lyne.beta';
e.android.package = 'com.sixseriess.lyne.beta';
e.android.adaptiveIcon.backgroundColor = '#0d0d10';
e.android.adaptiveIcon.foregroundImage = './assets/beta/android-icon-foreground.png';
e.updates = e.updates || {};
e.updates.requestHeaders = { ...(e.updates.requestHeaders || {}), 'expo-channel-name': 'beta' };
fs.writeFileSync('app.json', JSON.stringify(j, null, 2) + '\n');
console.log(`LYNE Beta ${VERSION} · ${e.ios.bundleIdentifier} · beta channel`);
