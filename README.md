<p align="center">
  <img src="./assets/logo.png" alt="MemoGlitch Emblem" width="96" />
</p>

<h1 align="center">MemoGlitch — Setup Guide &amp; Extension ZIP</h1>

<p align="center">
  <strong>Browser Memory Toolkit • Explore Beyond the Browser.</strong><br/>
  Scan, monitor, snapshot-diff, and modify live browser values locally across Desktop &amp; Load-Unpacked Compatible Android Browsers.
</p>

---

## 🌐 Live Setup Guide & Direct ZIP Download

- **Setup Website (`index.html`)**: [https://elsesourav.github.io/memo-glitch/](https://elsesourav.github.io/memo-glitch/)
- **Download Extension ZIP**: [`downloads/memo-glitch-latest.zip`](./downloads/memo-glitch-latest.zip)

> Source code is kept private in a separate repository; this public repository hosts the setup documentation, visual screenshots, browser compatibility notes, and pre-built `.zip` releases with `manifest.json` at the root.

---

## 🖥️ Desktop Setup (Chrome / Edge / Brave / Vivaldi / Opera / Arc)

1. **Download & Extract**: Download [`memo-glitch-latest.zip`](./downloads/memo-glitch-latest.zip) and unzip it once so `manifest.json` sits directly inside the extracted folder.
2. **Enable Developer Mode**: Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`) and toggle **Developer mode** ON at the top-right.
3. **Load Unpacked**: Click **Load unpacked** (top-left) and select the extracted folder containing `manifest.json`.
4. **Open Top-Right Extension Popup**: Click the **Extensions puzzle icon** in the top-right browser bar, pin **MemoGlitch**, and click its icon (or press `Alt+Shift+C`) to launch the floating popup on any tab.
5. **Scan & Modify Values**: Select your target `[Iframe]` or **All Frames**, enter a value, click **New Scan**, refine with **Next Scan**, and update via **Set** or **Freeze**.

---

## 📱 Mobile Setup (Load Unpacked Compatible Android Browsers)

Standard Chrome on Android and iOS Safari block unpacked extension loading. On Android, use one of these Chromium extension browsers that support Developer Mode and local extension loading:

| Android Browser | Local Extension Support | How to Load & Modify Values |
| :--- | :--- | :--- |
| **Kiwi Browser** | Developer Mode + **Load unpacked** / `.zip` | Open `kiwi://extensions` → **Developer mode** ON → **Load unpacked** or `+ (from .zip/.crx)` (`memo-glitch-latest.zip`) → open `⋮ → MemoGlitch`. *(Legacy project; stable APKs work.)* |
| **Titanium Browser** | Developer Mode + **Load unpacked** / `.zip` | Open `chrome://extensions` → **Developer mode** ON → **Load unpacked** folder picker or direct `.zip`. |
| **Ultimatum Browser** | Developer Mode + **Load unpacked** | Enable Extensions **Developer mode** → load unzipped folder or local package → launch from browser menu. |
| **Lemur Browser** | Developer Mode + `.crx` import | Supports local `.crx` package installs in Extensions settings (pack extracted folder via desktop Chrome first if needed). |

---

<p align="center">
  <sub>Maintained by <a href="https://elsesourav.com">ElseSourav</a> · <a href="mailto:contact@elsesourav.com">contact@elsesourav.com</a></sub>
</p>
