<p align="center">
  <img src="app/sce_sys/pic0.png" alt="Padrino Store" width="100%">
</p>

<p align="center">
  <b>The game catalog that goes straight to your PS5 — no PC, no extra steps.</b>
</p>

<p align="center">
  <a href="https://github.com/B4ckd0orl/Padrino-Store/releases/latest"><img src="https://img.shields.io/github/v/release/B4ckd0orl/Padrino-Store?style=for-the-badge&label=release&labelColor=1e1e1e&color=e09f3e" alt="Latest release" width="170"></a>
  <a href="https://github.com/B4ckd0orl/Padrino-Store/releases"><img src="https://img.shields.io/github/downloads/B4ckd0orl/Padrino-Store/total?style=for-the-badge&label=downloads&labelColor=1e1e1e&color=e09f3e" alt="Total downloads" width="185"></a>
  <a href="https://github.com/B4ckd0orl/Padrino-Store/actions/workflows/build.yml"><img src="https://img.shields.io/github/actions/workflow/status/B4ckd0orl/Padrino-Store/build.yml?branch=main&style=for-the-badge&label=build&labelColor=1e1e1e&color=e09f3e" alt="Build status" width="160"></a>
</p>

<p align="center">
  <a href="https://github.com/B4ckd0orl/Padrino-Store/releases/latest/download/PadrinoStore.exfat"><img src="https://img.shields.io/badge/Download-PadrinoStore.exfat-e09f3e?style=for-the-badge&labelColor=1e1e1e&color=1e1e1e" alt="Download PadrinoStore.exfat" width="400"></a>
  <br>
  <sub>Image for install with ShadowMount+ · Also available as <a href="https://github.com/B4ckd0orl/Padrino-Store/releases/latest/download/update-app.zip"><b>update-app.zip</b></a> for folder install</sub>
</p>

---

## What it is

Padrino Store is a homebrew app for PS5 that works as a game store: you browse a catalog of more than 2,400 titles with covers, scores and filters, and download them straight to the console disk. No intermediate PC, no extra steps.

---

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <b>2,400+ games</b><br>
      Catalog with covers, Metacritic, size, and filters by platform, status and genre. Editorial curation and weekly highlights.
    </td>
    <td width="50%" valign="top">
      <b>Native downloads</b><br>
      Straight to the internal disk or USB. Live speed, activity graphs, pause/resume and a priority queue.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>Multi-host with fallback</b><br>
      Each game comes with several sources. If one goes down, the app tries the next one automatically.
    </td>
    <td width="50%" valign="top">
      <b>Favorites and search</b><br>
      Persistent wishlist, search history, and file cleanup from the Files tab.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>28 languages</b><br>
      Español, English, Deutsch, Français, Italiano, Nederlands, Polski, Português (Brazil and Portugal), русский, Türkçe, Čeština, Magyar, Română, Svenska, Norsk, Dansk, Ελληνικά, 日本語, 中文 (Simplified and Traditional), العربية, فارسی, اردو, हिन्दी, বাংলা, Bahasa Indonesia and Tiếng Việt.
    </td>
    <td width="50%" valign="top">
      <b>In-app updates</b><br>
      When a new version comes out, the app tells you. You tap Install, it closes itself, and you are already updated. Works with both image and folder installs.
    </td>
  </tr>
</table>

---

## Requirements

- A **jailbroken PS5** running
  **[ShadowMount+](https://github.com/drakmor/ShadowMountPlus)** (for `.exfat` image install),
  or FTP access to `/data/` (for folder install).
- An **exFAT USB drive** (image method only).

---

## Installation

Choose the method that matches how you want to install:

<details>
<summary><b>Method A — .exfat image with ShadowMount+ (recommended)</b></summary>

<br>

1. **Download `PadrinoStore.exfat`** from the
   [latest release](https://github.com/B4ckd0orl/Padrino-Store/releases/latest).
   It is the only file you need: do not unzip it or change its extension.

2. **Copy it to an exFAT USB drive**, inside a folder named exactly `homebrew`
   at the root of the drive:

   ```text
   USB drive
   └── homebrew
       └── PadrinoStore.exfat
   ```

3. **Plug the USB drive into the PS5.** ShadowMount+ detects the file on its own, mounts it and
   installs it; it notifies you when it finishes.

4. **Open Padrino Store from the home screen.**

> [!TIP]
> Prefer FTP? Upload the `.exfat` onto the console, also into a
> `homebrew` folder: `/data/homebrew/PadrinoStore.exfat`.

</details>

<details>
<summary><b>Method B — Folder over FTP</b></summary>

<br>

1. **Download `update-app.zip`** from the
   [latest release](https://github.com/B4ckd0orl/Padrino-Store/releases/latest).

2. **Connect over FTP** to your PS5 and go to `/data/homebrew/`.

3. **Extract the zip** there. You should end up with a `PPSA99059` folder that contains `eboot.bin`:

   ```text
   /data/homebrew/
   └── PPSA99059/
       ├── eboot.bin
       ├── sce_sys/
       ├── data/
       └── ...
   ```

4. **Open Padrino Store from the home screen** (or from your homebrew launcher).

</details>

---

## Updates

You install it by hand once. After that, when a new version comes out, the app tells you
a few seconds after it starts:

1. A dialog opens with the changelog. Tap **Install**.
2. The app downloads the package, verifies it and places it over the old version.
3. It closes itself. Open it again and you are on the new version.

This works the same for image and folder installs. It needs about **600 MB free**
on the disk where it is installed.

---

## More features

- **Backup**: export wishlist, search history and favorites to a JSON file; import them whenever you want from Settings → Data.
- **Speed limit**: choose a download cap in Settings to leave bandwidth for other devices.
- **Phone control**: turn it on in Settings → Downloads. A phone on the same network can pause, resume and queue downloads from the console's page. The page is only as private as the long URL the TV shows.
- **Debrid services**: if you pay for Real-Debrid, AllDebrid, TorBox or Premiumize, put your API key in Settings → Downloads → Debrid. Before downloading from a slow or captcha host, the store asks the service for a direct link and downloads from its servers; with no key, or if the service refuses the link, the download continues through the host as usual. TorBox covers the most hosts in this store (VikingFile, AkiraBox, Datanodes, Buzzheavier, Archive.org, GoFile, 1fichier, MediaFire); Real-Debrid, AllDebrid and Premiumize cover 1fichier, MediaFire, Rapidgator and MEGA. Type the key with the on-screen keyboard, paste it from a phone after scanning a QR code, or read it from a `padrino-debrid.txt` file at the root of a USB drive (the key alone, or `{"provider": "torbox", "key": "..."}`); it stays only on the console and never goes into a backup. See [Debrid](#debrid).
- **Console interface**: Downloads and Settings redesigned with cards, animations and a live activity panel.

---

## Debrid

Many catalog sources are slow file hosts, or hosts that ask for a check in the browser. A paid
debrid service downloads them for you and gives you a direct link from its own servers. The
store uses it like this:

1. **Settings → Downloads → Debrid**: choose the service and enter your API key (you get it from the
   service site: `real-debrid.com/apitoken`, `alldebrid.com/apikeys`, `torbox.app/settings` or
   `premiumize.me/account`). If you would rather not type it with the controller, choose **Set the key
   from a phone**, scan the QR code with a phone on the same network, and paste the key on the page
   that opens; or save it on a USB drive as `padrino-debrid.txt` at the root (the key alone, or
   `{"provider": "torbox", "key": "..."}`) and choose **Read the key from a USB drive**. **Check the
   key** asks the service whose key it is and whether it is premium.
2. When you download, the store asks the service for a direct link for that source's host and downloads
   from there. The download row says `via TorBox` (or whichever service you use).
3. If there is no key, the service does not cover that host, or it refuses the link (quota, dead file,
   account without premium), the download continues through the host link exactly as before.

| Service | Store hosts it covers (December 2026) | Notes |
| --- | --- | --- |
| **TorBox** | VikingFile, AkiraBox, Datanodes, Buzzheavier, Archive.org, GoFile, Datavaults, FileCrypt, 1fichier, MediaFire, Rapidgator, MEGA | Downloads the file to its own servers first. If it already has it, the link is immediate; if not, the download row shows TorBox's progress and the store waits as long as needed on hosts that would otherwise go to the browser (VikingFile, AkiraBox, Datanodes, Buzzheavier); on the others it waits 90 s and then continues through the host while TorBox finishes, so the next try already finds it ready. Limit of 60 new links per hour, and a paid plan is required. Each host has its own per-file cap (AkiraBox 20 GB, VikingFile and Datanodes 100 GB, 1fichier and MediaFire 200 GB): the store does not ask for files the catalog already knows are larger, and says so on the row. |
| **Real-Debrid** | 1fichier, MediaFire, Rapidgator, MEGA | Immediate link. A premium account is required for almost every host. |
| **AllDebrid** | 1fichier, MediaFire, Rapidgator, MEGA | Immediate link; some hosts take a few seconds and the store waits. |
| **Premiumize** | 1fichier, MediaFire, Rapidgator, MEGA, GoFile | Immediate link. |

The host list updates itself from the service every time you open the store; the table is today's snapshot.
No service covers FileKeeper, Rootz, Ranoz or Link-Vault, and those continue as before. The key is sent only to the chosen service over HTTPS and is never written to the app log.

The phone QR path uses the same LAN page as Phone control. The console starts that server while the QR dialog is open, without turning Phone control on, and stops it when the dialog closes unless Phone control was already on. The phone and the console must be on the same network. Anyone who can see the QR can open the page and overwrite the key; the stored key is never sent back to the page.

---

## Troubleshooting

<details>
<summary><b>I don't see the icon on the home screen</b></summary>

<br>

- Confirm that **ShadowMount+ is running** (its notification appears at boot).
- The folder must be named **`homebrew`**, lowercase, at the **root** of the USB drive.
- Check that the file ends in **`.exfat`**: if your PC hides extensions you may have
  `PadrinoStore.exfat.zip`, and that will not install.
- Wait a minute: ShadowMount+ waits until the copy finishes before mounting.

</details>

<details>
<summary><b>I installed by folder and it does not start</b></summary>

<br>

- Check that the folder is named **`PPSA99059`** (not `update-app` or anything else).
- Confirm that **`eboot.bin`** is at the root of that folder, not in a subdirectory.
- Check permissions: FTP should have copied with read/write.

</details>

<details>
<summary><b>Padrino Store opens but the page does not load</b></summary>

<br>

- This is usually a damaged or incomplete copy of **`PadrinoStore.exfat`**. Delete the file from
  the `homebrew` folder **and** the icon from the home screen (as above), and download it
  again from the [latest release](https://github.com/B4ckd0orl/Padrino-Store/releases/latest).
- Copy it again with **PS5Upload** (or whichever method you use) and check that the file size
  matches the one listed on GitHub.

</details>

<details>
<summary><b>After updating it still shows the old version</b></summary>

<br>

The new version is already installed, but the console still has the old one loaded.
**Restart the console** and open the app again.

</details>

<details>
<summary><b>The update says there is no space</b></summary>

<br>

It downloads next to the installed app: free about 600 MB on that disk and try again.
When this happens, nothing has been changed yet.

</details>

<details>
<summary><b>How do I uninstall it?</b></summary>

<br>

**Image install**: delete `PadrinoStore.exfat` from the `homebrew` folder **first**, then
delete the icon from the home screen. The other way around, ShadowMount+ finds the file again
and puts the icon back.

**Folder install**: delete the `PPSA99059` folder from `/data/homebrew/` and then the icon.

</details>

---

## Build it yourself

<details>
<summary><b>Repo layout</b></summary>

<br>

| Folder / file | Contents |
| --- | --- |
| `app/` | The application: JSX, state, assets, catalog data and `app.json` (title id `PPSA99059`) |
| `ps5-react/` | The framework it runs on |
| `packaging/make-exfat.sh` | Builds the exFAT image that ShadowMount+ installs |
| `.github/workflows/build.yml` | The CI build |

</details>

<details>
<summary><b>CI</b></summary>

<br>

CI runs on `ubuntu-24.04` with clang 18. **Every push to `main`** builds and publishes
a release automatically: the tag is `v1.<run_number>` (always increasing), and the release
includes `PadrinoStore.exfat`, `update.zip` (image) and `update-app.zip` (folder).

You can also trigger a manual build from **Actions → Run workflow** on
any branch (useful for a hotfix without touching `main`).

</details>

<details>
<summary><b>Local build</b></summary>

<br>

On any Linux with the workflow packages (`clang-18`, `llvm-18`, `cmake`,
`ninja-build`, `nodejs`, `npm`, `zlib1g-dev`, `build-essential`, `pkg-config`, `unzip`,
`curl`, `exfatprogs` and Pillow from `ps5-react/requirements.txt`):

```sh
cd ps5-react
python3 tools/build_ps5.py --app-dir ../app --llvm /usr/bin
sudo ../packaging/make-exfat.sh dist/PPSA99059 ../PadrinoStore.exfat
```

The image is an exFAT volume with the app folder at the root, 64 KiB clusters
and the label `PADRINO`.

</details>

---

<p align="center">
  <img src="app/sce_sys/icon0.png" width="72" alt="Padrino Store">
</p>

<p align="center">
  <sub>Padrino Store is a non-profit homebrew project, with no affiliation or endorsement
  from Sony Interactive Entertainment. PlayStation and PS5 are trademarks of Sony Interactive
  Entertainment.</sub>
</p>
