# Swipe

Use your PC from any of your other devices: phone, iPad, laptop or TV, from anywhere, like Steam Link. You get the PC's screen with low delay and control it with touch, mouse, keyboard or a game controller. Connecting takes a **code and a password** the first time; after that, your devices are paired.

<p align="center"><img src="web/icons/icon-192.png" width="96" alt=""></p>

## Set it up

1. **On the PC:** open https://hudsoonvid.github.io/Swipe/ and click **Download Swipe Host**. Direct links: [Windows](https://github.com/Hudsoonvid/Swipe/releases/latest/download/Swipe-Host-Setup.exe) · [Mac](https://github.com/Hudsoonvid/Swipe/releases/latest/download/Swipe-Host-mac.dmg) · [Linux](https://github.com/Hudsoonvid/Swipe/releases/latest/download/Swipe-Host-linux.AppImage).
   - Windows: if it says "Windows protected your PC" (the app isn't code-signed), click *More info → Run anyway*.
   - Mac: right-click the app → *Open* the first time, then turn on Swipe Host under *System Settings → Privacy & Security → Screen Recording* and *Accessibility*, and restart it.
   - Linux: make the AppImage executable and run it. Control needs an X11 (Xorg) session.

   Swipe Host shows a **code** and **password**, starts with the PC, and keeps running in the tray when you close its window.
2. **On your phone, iPad, laptop or TV:** open https://hudsoonvid.github.io/Swipe/ (on iPhone/iPad, *Share → Add to Home Screen* gives you an app icon), enter the code and password, and tap **Connect**. You can also scan the QR code shown on the PC.
3. **The first time**, the PC asks **"Allow?"**. Click *Allow*. That device is now **paired**: it's listed under **My PCs**, and next time you just tap the PC, with no password.

The installers are rebuilt and published automatically on every change to `main` (release "Swipe Host (latest)"). To run from source instead: `npm ci --prefix desktop && npm start --prefix desktop`.

**School or work network blocks github.io?** Set up the Google address once (2 minutes): see [google/README.md](google/README.md). It serves the same page from `script.google.com` and updates itself on every push.

## Using your PC

- **Mouse and keyboard** work as usual. In full screen, Esc, Alt+Tab and similar keys go to the PC.
- **Touch** (phone or iPad): *Direct* mode (tap = click, long-press = right-click) or *Trackpad* mode (👆 button). Two fingers scroll, pinch zooms. ⌨ opens the keyboard. ⌘ Keys has Esc, Tab, arrows, Ctrl/Alt/Win, Alt+Tab and *Paste text*.
- **Game controllers** (Xbox, PlayStation, Switch Pro, or a TV remote that acts as one): connect one to the device you're holding. *Games* layout: left stick = WASD, right stick = mouse look, RT = click, LT = right-click, A = Space, and so on. *Desktop* layout: stick = mouse, A = click. Switch layouts in ⋯.
- **◀ ▶** switches between the PC's monitors.
- **⋯** has quality (*Auto*, *Data saver* for mobile data, *Sharpest* for small text) and live stats. The connection comes back by itself after a network drop.

### iPad (or any tablet) as the PC's keyboard, trackpad, pen tablet and touchscreen

On the iPad, open https://hudsoonvid.github.io/Swipe/ and tap **⌨🖱 Use as keyboard & trackpad** (or the ⌨🖱 button next to a PC under *My PCs*). The iPad becomes a wireless control deck for the PC. Video is only sent if you show the Screen window.

- **Windows you arrange yourself (like Stage Manager):** Keyboard, Trackpad, Hotkeys and Screen are windows. Tap **⤢ Arrange** to drag them by their bar, resize them from the corner, overlap them or close them. Edges snap to each other. **⚙ Layout** has presets: keyboard top / trackpad bottom (and reversed), keyboard left / trackpad right (and reversed), trackpad only, keyboard only, hotkeys + trackpad, screen + keyboard, screen only.
- **Screen window:** the PC's live picture. Touch it directly: tap = click there, hold = right-click, drag = drag, two fingers scroll. ◀ ▶ switch monitors.
- **Trackpad:** *Trackpad* mode moves the pointer (with acceleration, across all monitors). *Direct* mode (🎯) maps the pad onto the screen, so each spot on the pad is that spot on the screen. ◀ ▶ pick the monitor. Two-finger scrolling is fast and glides after a flick.
- **Mac trackpad gestures** (sent as the PC's own shortcuts):

  | Gesture | Does |
  | --- | --- |
  | Tap / two-finger tap | Click / right-click |
  | Pinch | Zoom |
  | Two-finger double-tap | Smart zoom |
  | Three or four fingers up | Task View (Mission Control on a Mac) |
  | Three or four fingers down | Show desktop (App Exposé on a Mac) |
  | Three or four fingers left / right | Switch desktops |
  | Pinch thumb + three fingers | Start (Launchpad on a Mac) |
  | Spread thumb + three fingers | Show desktop |
  | Three-finger tap | Middle click (Look Up on a Mac) |
  | Two fingers in from the right edge | Notifications |
  | Three-finger drag (optional) | Drag, as on a Mac |
  | Hold the space bar and slide | Move the pointer, like the iPad keyboard |

- **Apple Pencil:** points exactly where you touch: on the Screen window, in Direct mode, and on the trackpad (like a drawing tablet). Hover moves the pointer (iPad Pro). On a Windows PC, pressure and tilt reach drawing apps as real pen input. Your palm is ignored while you write.
- **Snap to buttons:** a Pencil tap (or a finger tap in Direct / Screen) that just misses a button, link, menu item, checkbox or tab clicks that control instead. Windows reports where they are through its accessibility interface. Turn it off in ⚙ Layout.
- **Keyboard:** 60% to 100% layouts with holdable keys and sticky modifiers. Tap Ctrl once and it applies to the next key. On 60%/70%, an *Fn* layer gives F1–F12 and arrows. A Magic Keyboard works too, and ⌨ in the toolbar brings up the iPad's own keyboard.
- **Sound only:** tap **🔊** in the toolbar to hide the keyboard and trackpad and just play the PC's sound on your phone or iPad; tap it again to get your layout back. To have sound *and* the controls, turn on *⚙ Layout → Play the PC's sound here*. Needs a Windows PC (the PC keeps playing the sound too).
- **Hotkeys (like a Stream Deck):** *⚙ → Edit hotkeys*. An action is a key combo (`Ctrl+Shift+Esc`, `Win+Shift+S`, `VolUp`), text in quotes (`"hello"`), a pause (`wait 300`), or several of those separated by commas: `Win+R, wait 400, "notepad", Enter`. `Mod` means Ctrl on Windows and ⌘ on a Mac.

Your layout, gestures and hotkeys are saved on the iPad.

The Pencil also works in the normal screen view (**Connect**): it draws with pressure, taps snap to buttons, and palms are ignored.

### Updates

Swipe Host updates itself on Windows and Linux: it checks GitHub every few hours, downloads new versions in the background and installs them when no device has been connected for a minute, then comes back in the tray. (A Mac app has to be code-signed to update itself, so on a Mac download new versions from the page.) The web page is always the newest version.

, plus a click on the PC when "Ask me before a new device connects" is on (the default). After that, the PC and the device recognise each other by the encryption certificate each keeps, so another device can't pretend to be yours. Under **Paired devices** on the PC you can make any device **view only** or **Remove** it (it then needs the password again). Devices find each other through the free public [PeerJS](https://peerjs.com) service (which also provides relay servers), but the password check (SPAKE2) and the video/input encryption (DTLS) are end to end, so that service can't read anything or get in the middle.

**Why an app on the PC?** A web page isn't allowed to move your mouse or type. You *can* share a PC's screen from the page itself ("share this screen view-only"), but then it can only be watched; your devices tell you this when you connect.

`swipe.html` is generated: edit `standalone/template.html` and run `npm run build:standalone`.

## What works where

| This device… | Share its screen | Be controlled remotely | View & control others |
| --- | --- | --- | --- |
| Windows / Mac / Linux, **Swipe Host app** | ✅ | ✅ mouse, keyboard, controller | ✅ |
| Windows / Mac / Linux / Chromebook, **browser** | ✅ | ❌ view only (browsers can't move your mouse) | ✅ |
| Android, **Swipe app** | ✅ | ✅ taps, swipes, typing, back/home | ✅ |
| iPhone / iPad, **Swipe app** | ✅ | ❌ view only (Apple doesn't allow it, see below) | ✅ |
| Any phone or tablet, **browser** | ❌ (browsers can't capture a phone screen) | ❌ | ✅ |

So, for example:

- **Phone → iPad**: install the Android app on the phone and share. On the iPad, open the Swipe website (or app), enter the code and password, and you can tap and type on the phone from the iPad.
- **iPad → PC**: install the iOS app on the iPad and share. The PC sees the iPad screen live (view only).
- **PC → phone/iPad**: run the desktop app on the PC, then control it from the phone or iPad with touch, trackpad mode and the on-screen keyboard.

> **Why can't an iPhone/iPad be controlled?** iOS gives apps no way to tap or type on behalf of the user. That's why TeamViewer, AnyDesk and similar apps can only *view* iPhones and iPads too. Android allows control through an accessibility service, which Swipe uses.

## Advanced: your own Swipe server (optional)

Everything above works without a server. The rest of this README covers the original server-based setup, which also has Android and iOS apps.

### 1. Run a Swipe server (once)

Every device connects through your Swipe server. The server pairs devices by code and serves the web app. Once two devices are connected, the video goes **directly between them**.

- **Easiest:** deploy to [Render](https://render.com) for free. Go to *New → Blueprint*, pick this repository, and it uses [`render.yaml`](render.yaml). You get an address like `https://swipe-xxxx.onrender.com`. (Free instances sleep when idle, so the first visit can take ~30 s.)
- **Docker:** `docker build -t swipe . && docker run -p 8080:8080 swipe`. Put it behind HTTPS, which browsers require for screen sharing.
- **Your own server with HTTPS and a relay:** see [`deploy/`](deploy): `cp .env.example .env`, edit it, then `docker compose up -d`.
- **Local test:** `npm start --prefix server` (after `npm ci --prefix server`), then open http://localhost:8080.

### 2. Get Swipe on your devices

- **Any browser:** open your server's address. On a phone or tablet, use *Share → Add to Home Screen* for a full-screen app.
- **Desktop app (Windows, macOS, Linux):** download from the repository's [Releases](../../releases). They're built automatically when a `v*` tag is pushed. You can also grab them from the latest CI run's artifacts, or run from source with `npm ci --prefix desktop && npm start --prefix desktop`.
  - macOS: allow Swipe in *System Settings → Privacy & Security → Screen Recording* and *Accessibility*. The CI build is unsigned, so right-click the app → *Open* the first time.
  - Linux: remote control needs an X11 ("Xorg") session; Wayland blocks synthetic input.
- **Android:** install `Swipe-android.apk` from Releases (allow installing from your browser). To allow remote control, tap *Turn on remote control* in the app and enable **Swipe remote control**. On Android 13+, if the switch is greyed out, go to *App info → ⋮ → Allow restricted settings* first.
- **iPhone / iPad:** open `ios/` on a Mac, run `brew install xcodegen && cd ios && xcodegen generate`, open `Swipe.xcodeproj`, choose your Apple ID team under *Signing & Capabilities* for both targets (change the bundle IDs and the App Group if Xcode asks), and run it on your device. CI also produces an unsigned `.ipa` for sideloading tools.

Without a server address, the desktop app runs as **Swipe Host** (the single-file edition with remote control, above); with one, it uses your Swipe server. Set `SWIPE_PEER_HOST`, `SWIPE_PEER_PORT`, `SWIPE_PEER_PATH` and `SWIPE_PEER_SECURE=0|1` to use your own PeerJS server instead of the public one.

In each app, enter your server address in Settings. To skip this step, set a repository variable `SWIPE_SERVER` (for example `https://swipe.example.com`) before building, and it's baked into the desktop, Android and iOS builds.

### 3. Connect

1. On the device you want to share: tap **Share** / **Start sharing**. It shows a **9-digit code** and a **password**.
2. On the other device: enter the code and password and tap **Connect**, or simply scan the QR code shown on the sharing device.

The code stays the same for each device. The password is random; you can make a new one or set your own at any time. Devices that are already connected stay connected when you change it.

## Using it

**With a mouse and keyboard:** it works like a normal remote desktop. In full screen (Chrome/Edge), keys like Esc and Alt+Tab go to the remote computer. On a Mac viewer, ⌘ is sent as Ctrl to Windows and Linux.

**With touch (phone/iPad controlling a computer):**

- *Direct mode*: tap = click, long-press = right-click, drag = drag.
- *Trackpad mode*: drag moves the pointer, tap = click, tap then drag = drag, two-finger tap = right-click.
- Two fingers = scroll, pinch = zoom into the remote screen.
- ⌨ opens the on-screen keyboard. The keys panel has Esc, Tab, arrows, sticky Ctrl/Alt/⌘ and *Paste text*.

**Controlling an Android phone:** tap, swipe and long-press map directly, and the toolbar has Back, Home and Recents. Typing goes into the focused text field.

**Several screens:** in the desktop app, every monitor is available automatically. In a browser (including `swipe.html`), click **+ Add screen** while sharing to offer another screen or window. Viewers tap **◀ ▶** in the toolbar to move between them (in `swipe.html`, `[` and `]` work too; in the full app those keys go to the remote computer). The picture changes for everyone watching.

**Toolbar:** you can also disconnect, pick a monitor (multi-screen computers), reset zoom, go full screen, and show live stats (latency, fps, bitrate, direct or relayed).

## Low delay

- Video and input travel **peer-to-peer over WebRTC (UDP)**, so there is no server in the middle when a direct path exists.
- The viewer renders frames as soon as they're decoded (`jitterBufferTarget = 0`).
- **H.264** is preferred because phones, tablets and PCs have hardware encoders and decoders for it.
- Pointer moves use an *unordered, no-retransmit* data channel, so a lost packet never holds up newer moves. Clicks and keys use a reliable channel.
- The desktop app injects input with no artificial delay; robotjs's default 10 ms per event is turned off. The Android app dispatches gestures directly.
- Quality presets: *Balanced*, *Sharp text*, *Smooth motion*. You can also set the max resolution and codec in Settings.

## Working from anywhere (TURN)

Most connections go directly between devices. Some networks don't allow that, especially phones on **mobile data** and strict company or hotel Wi-Fi. For those cases, the server should hand out a **TURN relay**:

- [`deploy/docker-compose.yml`](deploy/docker-compose.yml) includes coturn and configures everything (`TURN_URLS` + `TURN_SECRET`).
- Or use any TURN provider: set `TURN_URLS` with `TURN_USERNAME`/`TURN_PASSWORD`, or use Cloudflare's TURN service with `CF_TURN_KEY_ID` + `CF_TURN_API_TOKEN`.

Server settings (environment variables): `PORT`, `TRUST_PROXY=1` (behind a proxy), `DATA_DIR` (keeps device codes across restarts), `STUN_URLS`, `TURN_URLS`, `TURN_SECRET`, `TURN_USERNAME`, `TURN_PASSWORD`, `CF_TURN_KEY_ID`, `CF_TURN_API_TOKEN`, `MAX_VIEWERS`.

## Security

- **The password never leaves your devices.** The devices check it with [SPAKE2](docs/PROTOCOL.md#2-pairing-spake2-data-payloads), a password-authenticated key exchange. The server only relays messages, and anyone watching (including the server) learns nothing they could use to guess the password offline.
- **The server can't intercept the connection.** The WebRTC setup, including the encryption fingerprints, is sent encrypted and authenticated with a key that only devices knowing the password share. Media and input are encrypted end to end (DTLS-SRTP).
- **Guessing is throttled.** Each attempt is one guess. After 5 wrong passwords a code is locked for an increasing amount of time, and attempts are rate-limited per network.
- **You stay in control.** Hosts see who is connected and can disconnect them. The desktop app shows a notification when a device connects. You can turn remote control off and keep sharing view-only. Generated passwords have about 40 bits of randomness; if you set your own, use 8+ characters.

## Project layout

```
server/    Node.js signaling server (+ serves web/)       npm test --prefix server
web/       Web app: viewer for every device, host for desktop browsers
desktop/   Electron app: host with mouse/keyboard control  npm test --prefix desktop
android/   Android app (Kotlin): host with touch control   ./gradlew testDebugUnitTest assembleRelease
ios/       iOS/iPadOS app (Swift): host via ReplayKit       swift test (ios/SwipeCore), xcodegen
deploy/    Docker Compose with HTTPS (Caddy) and TURN (coturn)
docs/      Protocol spec and cross-platform crypto test vectors
tests/e2e  Browser + desktop end-to-end tests (Playwright)
```

Tests: `npm ci && npm ci --prefix server && npm ci --prefix desktop`, then:

- `npm test --prefix server` for the crypto vectors, signaling, lockouts and static serving.
- `npm test --prefix desktop` for the input mapping.
- `xvfb-run -a -s "-screen 0 1280x800x24" npm run test:e2e` for real browser sessions (video, wrong password, QR link, touch gestures), plus the real desktop app receiving clicks and typing from a viewer.

CI runs all of these and also builds the Windows, macOS and Linux installers, the Android APK, and the iOS app. Pushing a tag like `v1.0.0` publishes them as a GitHub Release.

## Known limitations

- iPhone and iPad can be watched, not controlled (an iOS restriction).
- Android asks for permission each time sharing starts (an Android rule). Some screens, such as password fields and banking apps, may appear black.
- On Windows, the desktop app can't control windows running as administrator unless Swipe itself runs as administrator. The secure screens (UAC prompts, lock screen) can't be controlled.
- Linux remote control needs an X11 session.
