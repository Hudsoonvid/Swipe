# Swipe through Google

For networks that block `github.io` and `vercel.app` but allow Google (school Wi-Fi, for example). [`Code.gs`](Code.gs) is a Google Apps Script web app: it serves the newest `swipe.html` from this repo on a `script.google.com` address, the same way Site Mutagen gets through.

- **Always current:** each visit checks the newest commit on `main` (at most 30 seconds old), so a push shows up on the next refresh. A page that's already open shows a *Swipe was updated* bar with a Refresh button.
- **Fewer outside requests:** the icons and the PeerJS library are built into the page, so it doesn't need the CDNs. Connecting still talks to the public PeerJS service (`0.peerjs.com`) and to your PC directly, like the normal page.
- **Invite links and QR codes** point at the Google address, as `?c=CODE&p=PASSWORD`.

## Set it up (once, about 2 minutes)

1. Go to [script.google.com](https://script.google.com) signed in with the account you use at school, and click **New project**. Name it **Swipe**.
2. Delete what's in `Code.gs` and paste in the whole of [`Code.gs`](Code.gs) from this folder. Click **Save**.
3. Click **Deploy → New deployment**, click the gear next to *Select type* and pick **Web app**.
   - *Execute as:* **Me**
   - *Who has access:* **Anyone** (if your school account doesn't offer it, pick the one with your school's name)
4. Click **Deploy**, then **Authorize access** and allow it. It asks to "connect to an external service": that's it fetching the page from GitHub.
5. Copy the **Web app URL** (`https://script.google.com/.../exec`). That's your Swipe address. On an iPad, open it and use *Share → Add to Home Screen*.

You never have to touch it again: updates come from GitHub. Only if `Code.gs` itself changes, paste the new one in and use **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**, which keeps the same address.

To put it on a Google Site too: *Insert → Embed → By URL* and paste the Web app URL.

## Good to know

- Sharing **this** device's screen from the page (not from Swipe Host) may not work inside Google's frame, because browsers can limit screen capture in embedded pages. Controlling your PC, the keyboard/trackpad deck and the Pencil all use the same connection as the normal page.
- If school also blocks `peerjs.com`, nothing on the web can connect, through Google or not.
- Optional: if GitHub's commit feed ever fails, the script falls back to GitHub's API. Add a script property `GITHUB_TOKEN` (*Project Settings → Script properties*) with a read-only token to raise its limits. Without either it serves `main` with up to about 5 minutes' delay.
