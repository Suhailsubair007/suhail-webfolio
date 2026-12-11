I took [Deelo's](/work/deelo) React Native Android app through its Google Play release with Expo. Building the app is the part everyone plans for; the release has its own list of steps, and a few of them can only be done once or are hard to undo. This is the checklist I would hand to anyone shipping an Expo app to Play for the first time.

## Decide the permanent things first

**The package name.** `android.package` in your app config (for example `in.example.app`) identifies the app on Google Play forever. It cannot be changed after the first upload, so choose it deliberately and keep it the same across environments that ship to the store.

```json
{
  "expo": {
    "name": "Example",
    "android": {
      "package": "in.example.app",
      "versionCode": 1
    }
  }
}
```

**The signing key.** Google Play signs the app that users install with an app signing key that Google holds (Play App Signing). You sign uploads with a separate upload key. EAS Build can generate and store that upload keystore for you; if you manage it yourself, back it up somewhere safe, because losing it means a support request to reset it.

## Let EAS manage version codes

Every build uploaded to Play needs a higher `versionCode` than the last one. Forgetting to bump it is the most common reason an upload is rejected. Let EAS track it remotely and increment it on every production build:

```json
{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "production": {
      "android": { "buildType": "app-bundle" },
      "autoIncrement": true
    }
  }
}
```

Google Play requires an Android App Bundle (`.aab`) for new apps, which is what the production profile above builds:

```bash
eas build --platform android --profile production
```

## Upload the first build by hand

Automated submission through the Google Play API only works once the app exists in Play Console and has had a build uploaded. Create the app in Play Console, download the first `.aab` from EAS, and upload it manually to the internal testing track. After that, `eas submit` can upload every later build for you, using a Google service account key with access to the app:

```bash
eas submit --platform android --profile production
```

## Fill in everything Play asks about the app

Before a release can go out, Play Console needs the app's details, and reviews stall on these more than on the code:

- **Store listing:** name, short and full description, icon, feature graphic and phone screenshots.
- **Privacy policy:** a public URL, required for most apps and for any app that handles personal data.
- **Data safety form:** what data the app collects and shares, and why. It has to match what the app and its SDKs actually do, including analytics and crash reporting.
- **Content rating questionnaire, target audience, and ads declaration.**
- **App access:** if features sit behind a login, give the reviewers working test credentials.

## Move through the testing tracks

Use the tracks in order. Internal testing reaches a small list of testers within minutes and is the place to catch crashes on real devices. Closed testing widens the group. Production goes to everyone, and a staged rollout lets you release to a percentage of users first and halt it if crash reports climb. Check Play Console's current requirements for your account type too: newer personal developer accounts must run a closed test with a minimum number of testers before production access is granted.

## Ship small fixes without a store release

For changes that only touch JavaScript and assets, EAS Update can deliver an update over the air, without a new build or review. Set a `runtimeVersion` policy so an update only reaches builds with compatible native code, and keep anything that changes native modules or permissions on the normal build-and-release path.

## The short version

Choose the package name once, let EAS handle signing and version codes, upload the first bundle by hand, take the store paperwork seriously, and release through internal testing before anyone else sees it. Done in that order, a first Play release is a checklist rather than a week of rejected uploads.
