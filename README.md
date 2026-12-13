# Mongol_Huu Games — Studio Website

**CREATE. PLAY. CONQUER.**

A static website for the independent game studio Mongol_Huu Games, in Mongolian and English. It runs on free GitHub Pages and needs no server, no database and no paid service.

---

## What's in the folder

```
Mongol_Huu_Games/
├── index.html          Home: hero, featured games, latest releases, game library (search + filters)
├── game.html           Game detail page (opens as game.html?id=GAME-ID)
├── about.html          About the studio
├── contact.html        Contact details, social links, email form
├── upload.html         Step-by-step guide to publish your own game
├── css/style.css       All styling (colors and fonts are variables at the top)
├── js/games.js         ★ YOUR GAME LIST — edit this to add games
├── js/language.js      All Mongolian / English interface text
├── js/main.js          Site logic + ★ your email and social links (SITE section at the top)
├── assets/images/      Covers, screenshots, share image (replace with your own)
├── assets/icons/       Favicons and app icons
├── assets/fonts/       Oswald + IBM Plex Sans (self-hosted, include Mongolian Ө and Ү)
├── README.md           This guide
└── .nojekyll           Tells GitHub Pages to serve the files exactly as they are
```

**To try the site on your computer,** double-click `index.html`. It opens in your browser and everything works, including the language switch.

## Uploading your own game

Open **[upload.html](upload.html)** on the website. In short:

1. Package your finished Windows build or browser game as a `.zip`.
2. Upload that ZIP as an asset on a [new GitHub Release](https://github.com/sonhuc23-arch/Mongol_Huu_Games/releases/new).
3. Copy the ZIP asset link, add your game's details and link to `js/games.js`, then commit the change.

The website cannot accept or store uploads directly because it is a static site. GitHub Releases stores the downloadable game file; anyone can download files you publish there.

---

## Step 1 — Put the website on GitHub

You don't need to install anything. Everything below happens in your web browser.

1. Create a free account at **github.com** if you don't have one.
2. Click the **+** button (top right) → **New repository**.
3. In **Repository name**, type `Mongol_Huu_Games`.
4. Choose **Public**. Free GitHub Pages requires a public repository.
5. Click **Create repository**.
6. On the new empty repository page, click the link **uploading an existing file**.
7. Open the `Mongol_Huu_Games` folder on your computer. Select **everything inside it** (the HTML files plus the `css`, `js` and `assets` folders) and drag it into the browser window.
   - `index.html` must end up at the top level of the repository, not inside another folder.
   - The browser uploader handles up to 100 files at a time and files up to 25 MB each. This project is well under both limits.
8. Scroll down, leave **Commit directly to the main branch** selected, and click **Commit changes**.

**The hidden `.nojekyll` file:** Windows and macOS hide files whose names start with a dot, so it may not upload by dragging. Check the file list on GitHub. If `.nojekyll` is missing, click **Add file → Create new file**, type `.nojekyll` as the name, leave the content empty, and click **Commit changes**.

---

## Step 2 — Publish it for free with GitHub Pages

1. In your repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and folder **/ (root)**, then click **Save**.
5. Wait 1–2 minutes and refresh the page. GitHub shows your address:

   ```
   https://YOUR-USERNAME.github.io/Mongol_Huu_Games/
   ```

That's your live website. Every time you change a file on GitHub, the site updates by itself within a minute or two.

All links in the site are relative, so the site works at this project address. It also works if you later rename the repository or move to a custom domain.

---

## Step 3 — Upload a game ZIP to GitHub Releases and connect the download button

Game files don't go inside the website folder. They go in **Releases**, which accepts large files (each file up to 2 GB) and has no bandwidth limit.

### 3a. Prepare the ZIP

- Put your game build in a folder and compress it to `.zip`.
  - **Windows game:** the folder with your `.exe` and its data files.
  - **Browser game:** the folder with its `index.html` and assets.
- Use a filename **without spaces**, for example `Steppe-Legends-Windows-v1.0.0.zip`.

### 3b. Create the release

1. Open your repository's main page. In the right sidebar, click **Releases** (or **Create a new release**).
2. Click **Draft a new release**.
3. Click **Choose a tag**, type a version such as `v1.0.0`, and click **Create new tag**.
4. In **Release title**, type something like `Steppe Legends v1.0.0`.
5. Drag your `.zip` file into the box labelled **Attach binaries by dropping them here or selecting them**. Wait until the upload finishes.
6. Click **Publish release**.

### 3c. Copy the download link

1. On the published release, find your ZIP under **Assets**.
2. Right-click the ZIP name → **Copy link address**. It looks like this:

   ```
   https://github.com/YOUR-USERNAME/Mongol_Huu_Games/releases/download/v1.0.0/Steppe-Legends-Windows-v1.0.0.zip
   ```

### 3d. Add your game to `js/games.js`

1. In your repository, open `js/games.js` and click the **pencil icon** (Edit).
2. Add a game object inside the `window.MH_GAMES` list. The [upload page](upload.html) includes a copyable example. Set these fields:

   ```js
   version: "1.0.0",
   fileSize: "245 MB",          // shown on the button and detail page
   status: "released",
   downloadUrl: "https://github.com/YOUR-USERNAME/Mongol_Huu_Games/releases/download/v1.0.0/Steppe-Legends-Windows-v1.0.0.zip",
   ```

3. Click **Commit changes**.

The **Download** button appears automatically.

**How the site prevents broken downloads:** a game only gets a Download button when `downloadUrl` is a real GitHub Releases link ending in `.zip`. Otherwise it shows a striped **Coming Soon** button that can't be clicked. If you paste a link in the wrong format, the browser console (F12) explains what the site expected.

**Tip, always the newest version:** a link of this form always downloads the ZIP from your most recent release, as long as the filename stays the same:
`https://github.com/YOUR-USERNAME/Mongol_Huu_Games/releases/latest/download/Steppe-Legends-Windows.zip`

**Tip, playable browser games:** you can also put a browser game build in a folder of the repository, for example `play/last-watch/index.html`. Then set
`playUrl: "https://YOUR-USERNAME.github.io/Mongol_Huu_Games/play/last-watch/"`
and a **Play Online** button appears on its detail page.

---

## Adding a new game

Everything is in `js/games.js`. The [upload page](upload.html) has step-by-step instructions and a game entry example.

1. Add your game object inside the `window.MH_GAMES` array (`[ ]`).
2. Fill in the values:
   - `id`: unique, lowercase, with dashes, for example `"steppe-legends"`. The detail page becomes `game.html?id=steppe-legends`.
   - `title`, `shortDescription`, `description`, `features`: write each in `mn` and `en`.
   - `genre`: any of `strategy`, `action`, `adventure`, `survival`, `puzzle`, `simulation`, `rpg`, `platformer`, `shooter`, `historical`, `experimental`.
   - `platform`: `windows`, `browser`, or both.
   - `status`: `released`, `early-access`, `in-development` or `coming-soon`.
   - `featured: true` puts it in Featured Games on the home page.
   - `releaseDate: "2027-03-15"` sorts it in Latest Releases (newest first).
3. Add a valid GitHub Releases ZIP link to `downloadUrl` to enable the download button. Keep it empty until the release is published.

The search, genre filter and platform filter pick up new genres and platforms automatically.

---

## Replacing the images

All artwork in `assets/images/` is placeholder art and labelled as such.

| Image | Recommended size | Where it is set |
|---|---|---|
| Game cover | 1280 × 720 (16:9) | `cover` in `js/games.js` |
| Screenshots | 1280 × 720 (16:9) | `screenshots` in `js/games.js` |
| Share preview | 1200 × 630 | `assets/images/og-image.png` |
| Favicon / logo | square | `assets/icons/` |

- Save covers and screenshots as **.webp** or **.jpg**, ideally under 300 KB each, so the site loads fast. Free tool: **squoosh.app**.
- Upload them to `assets/images/` (on GitHub: open the folder → **Add file → Upload files**). Then write the new path in `games.js`, for example `cover: "assets/images/steppe-legends-cover.webp"`.
- File names are case-sensitive on GitHub Pages: `Cover.webp` and `cover.webp` are different files.
- If a path is wrong, the site shows a neutral placeholder instead of a broken image.

---

## Your email and social links

Open `js/main.js`. At the very top there's a **SITE** section:

```js
var SITE = {
  email: "",
  social: [
    { id: "facebook",  name: "Facebook",  url: "" },
    { id: "instagram", name: "Instagram", url: "" },
    ...
```

Put your real addresses between the quotes. Links must start with `https://`. Anything left empty shows as a clearly marked placeholder that can't be clicked.

Once an email is set, the contact form works too. It opens the visitor's email app with the message already filled in, so no server is needed.

---

## Changing interface text

All buttons, headings and labels are in `js/language.js`, in a Mongolian (`mn`) section and an English (`en`) section with the same keys. Edit both. Game text lives in `js/games.js`.

The site opens in Mongolian by default. To change that, set `DEFAULT_LANG = "en"` near the top of `js/language.js`. The visitor's choice is remembered between pages and visits.

When typing Mongolian, double-check **Ү/ү** versus **У/у** and **Ө/ө** versus **О/о**. They look similar but are different letters.

---

## Social share preview (optional, after publishing)

Facebook, Messenger and Discord need the full address of the preview image. In each HTML file, find these two lines:

```html
<meta property="og:image" content="assets/images/og-image.png">
<meta name="twitter:image" content="assets/images/og-image.png">
```

Replace the value with:
`https://YOUR-USERNAME.github.io/Mongol_Huu_Games/assets/images/og-image.png`

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Site shows 404 | Check that `index.html` is at the top level of the repository and that Pages is set to **main / (root)**. Wait 2 minutes. |
| Changes don't appear | Wait 1–2 minutes, then hard-refresh: **Ctrl + F5** (Windows) or **Cmd + Shift + R** (Mac). On a phone, close and reopen the tab. |
| Game shows "Coming Soon" instead of Download | `downloadUrl` is empty or not a `github.com/.../releases/download/.../FILE.zip` link. Copy it again from the release's **Assets**. |
| Game list is empty | No games are published yet, or there's a typo in `js/games.js`. Follow [the upload guide](upload.html) to add your first game. |
| Image doesn't show | Check the path and the upper/lower case of the file name. |

---

## Technical notes

- HTML5, CSS3 and vanilla JavaScript. No frameworks, build tools or external services.
- Fonts are self-hosted, so the site makes no requests to third parties.
- Responsive from 320 px phones to wide desktops. Includes a mobile menu, keyboard navigation, visible focus outlines, and respects the "reduce motion" setting.
- SEO: page titles, descriptions, Open Graph / Twitter tags, structured data, favicons and a web manifest.
- Works from GitHub Pages, any static host, or by opening `index.html` directly.
