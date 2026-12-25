<p align="center"><img src="assets/one-dive.svg" width="96" alt="One Dive"></p>

# One Dive

A desktop voice assistant project by Dinesh Builds, based on [Opensky](https://github.com/saadkamal/opensky) by Saad Kamal and contributors.

## Get updates directly from Saad Kamal

**[Download the latest official Opensky release](https://github.com/saadkamal/opensky/releases/latest)**

This link follows the latest stable release automatically. It takes you to the original publisher. The installed app will be named **Opensky**.

On Windows x64, choose the file ending in `win-x64-Setup.exe`. Run the installer and enable automatic updates in the app. The portable ZIP requires manual updates. For macOS or Linux, use the installation notes on the release page.

## One Dive development build

The One Dive source below has separate branding and an independent update channel. It is still in development. There is no published One Dive installer yet. Installing from source does not subscribe you to the original publisher’s binary updates.

Use Node.js 24 and npm in a local checkout.

```sh
npm ci --ignore-scripts
npm start
```

For a local Windows x64 installer and ZIP on Windows, run `npm run dist:windows`. This does not publish a release. Test with a non-sensitive desktop and review permissions before enabling computer control.

[Original documentation](UPSTREAM.md) · [Security notes](SECURITY.md) · [MIT license](LICENSE)

Copyright © 2026 Saad Kamal and Opensky contributors. One Dive is an independent fork.
