<p align="center">
  <img src="./assets/logo.png" alt="MemoGlitch Emblem" width="96" />
</p>

<h1 align="center">MemoGlitch — Setup Guide &amp; Release Download</h1>

<p align="center">
  <strong>Browser Memory Toolkit • Explore Beyond the Browser.</strong><br/>
  Scan, monitor, snapshot-diff, and modify live browser values locally across Desktop &amp; Extension-Ready Android Browsers.
</p>

---

## 🌐 Interactive Setup Page & Direct Download

- **Live Setup Guide (`index.html`)**: [https://elsesourav.github.io/memo-glitch/](https://elsesourav.github.io/memo-glitch/)
- **Direct Extension Archive (ZIP)**: [`downloads/memo-glitch-latest.zip`](./downloads/memo-glitch-latest.zip)

> Source code is kept private in a separate repository; this public repository hosts the setup documentation, step-by-step screenshots, and pre-built unpacked `.zip` releases.

---

## 🖥️ Desktop Setup (Chrome / Edge / Brave / Vivaldi / Opera / Arc)

1. **Download & Extract**: Download [`memo-glitch-latest.zip`](./downloads/memo-glitch-latest.zip) and unzip it once so you see `manifest.json` inside the extracted folder.
2. **Open Extensions**: Go to `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
3. **Enable Developer Mode**: Switch **Developer mode** ON in the top-right corner.
4. **Load Unpacked**: Click **Load unpacked**, choose the extracted folder containing `manifest.json`, and pin **MemoGlitch** to your toolbar (`Alt+Shift+C` shortcut).

---

## 📱 Mobile Browser Setup (Android Extensions)

On Android, standard Chrome blocks custom extensions—use an extension-capable Chromium mobile browser instead:

| Mobile Browser | ZIP / Developer Mode | Steps to Load &amp; Modify Values |
| :--- | :--- | :--- |
| **Kiwi Browser** | Direct `.zip` import | `⋮ Menu → Extensions` (`kiwi://extensions`) → Enable **Developer mode** → tap **`+ (from .zip/.crx/.user.js)`** → pick `memo-glitch-latest.zip` directly → open `⋮ → MemoGlitch` on any game tab. |
| **Lemur Browser** | `.zip` &amp; Developer Mode | Open **Extensions** → turn ON **Developer mode** → import `memo-glitch-latest.zip` → launch from extension menu to scan &amp; edit values. |
| **Quetta / Mises** | Extension Support | Open Extensions settings, enable extension loading, import `.zip` / unpacked folder, and launch on any page. |
| **Edge Canary (Android)** | Dev Extension Flag | Enable Android extension testing in `edge://flags` and load in Extensions Developer options. |

> `manifest.json` sits directly at the **root** of `memo-glitch-latest.zip`, so Android browsers can import the `.zip` without unzipping while desktop browsers extract it into one clean folder.

---

## ⚙️ Basic Usage & Features

- **Scopes**: `All Scopes`, `WASM Memory` (`Int32`..`Float64`), `JS Variables`, `Web Storage`, and `IndexedDB`.
- **Frame Selection**: Inspect `[Top]`, specific `[Iframe]` game frames (PlayCanvas, Unity WebGL, Godot, Phaser, Construct, RPG Maker), or **`All Frames`** simultaneously.
- **Closure & BigNumber Capture**: Keep **Capture Closures & Wrappers** and **Probe UI Readers & Sync HUD** enabled in **Settings** to catch closure wallets and refresh UI counters after edits.
- **Memory Lab & Speed**: Relative fuzzy snapshots, XOR/affine/bitmask analysis, speed multiplier (`0.1x–100x`), time skip (`+Date`/`performance.now`), and persistent Watchlist profiles.

---

<p align="center">
  <sub>Maintained by <a href="https://elsesourav.com">ElseSourav</a> · <a href="mailto:contact@elsesourav.com">contact@elsesourav.com</a></sub>
</p>
