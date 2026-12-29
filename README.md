<div align="center">

<img src="assets/icons/d-os-logo.svg" width="84" height="84" alt="D-os Logo" />

# D-os

**A macOS-inspired interactive developer portfolio running in the browser.**

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Zustand.

<p>
  <a href="#preview">Preview</a> •
  <a href="#features">Features</a> •
  <a href="#applications">Applications</a> •
  <a href="#terminal-commands">Terminal</a> •
  <a href="#keyboard-shortcuts">Shortcuts</a> •
  <a href="#getting-started">Getting Started</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.2.10-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16.2.10" />
  <img src="https://img.shields.io/badge/React-19.2.4-20232a?style=flat-square&logo=react&logoColor=61dafb" alt="React 19.2.4" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055ff?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Zustand-5-443e38?style=flat-square" alt="Zustand 5" />
</p>

</div>

---

## <img src="assets/icons/monitor.svg" width="20" height="20" align="absmiddle" alt="" /> Preview

### Desktop Homepage

![D-os Desktop Homepage](assets/homepage.png)

<details>
<summary>View Lock Screen Preview</summary>
<br />

![D-os Lock Screen](assets/lockscreen.png)

</details>

---

## <img src="assets/icons/layers.svg" width="20" height="20" align="absmiddle" alt="" /> Features

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/icons/shield.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Boot &amp; Lock Screen Flow</strong><br />
      Simulated macOS startup progress screen, power options (Sleep, Restart, Shut Down), live clock, and animated login transition into the desktop.
    </td>
    <td width="50%" valign="top">
      <img src="assets/icons/window.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Window Manager &amp; Mission Control</strong><br />
      Draggable, resizable windows with z-index focus management, minimize/maximize persistence, dock bounce animations, and a tiled Mission Control overview.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/icons/compass.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Spotlight &amp; Command Palette</strong><br />
      Keyboard-driven quick search (<code>Cmd/Ctrl + Space</code>) and command runner (<code>Cmd/Ctrl + K</code>) to jump straight into apps, projects, settings, or resume sections.
    </td>
    <td width="50%" valign="top">
      <img src="assets/icons/palette.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Themes, Widgets &amp; Control Center</strong><br />
      Switch between Light, Dark, Auto, Midnight, and Black themes; adjust brightness, wallpaper blur, dock sizing/magnification, and toggle draggable desktop widgets.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/icons/volume.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Startup Chime &amp; Procedural Audio</strong><br />
      Startup audio playback alongside Web Audio API synthesized UI feedback sounds (click, bloop, window open/close, trash, and login chime) respecting volume settings.
    </td>
    <td width="50%" valign="top">
      <img src="assets/icons/mail.svg" width="18" height="18" align="absmiddle" alt="" /> <strong>Live Mail Server Action</strong><br />
      Integrated contact form inside the Mail app backed by a Next.js Server Action powered by Resend with HTML escaping and configurable recipient address.
    </td>
  </tr>
</table>

---

## <img src="assets/icons/grid.svg" width="20" height="20" align="absmiddle" alt="" /> Applications

### Dock Apps

| Application | Description |
| :--- | :--- |
| **Finder** | Virtual filesystem browser with Grid, List, Gallery, and Column views, Quick Look preview, search, multi-select marquee, and inline rename. |
| **My Journey** | Interactive timeline highlighting education, milestones, and community involvement. |
| **Projects** | Showcase of featured and archived software engineering projects with stack and repo links. |
| **Photos** | Album gallery covering certificates, college events, esports, hackathons, and highlights. |
| **Terminal** | Interactive zsh-styled shell with command history, ASCII `neofetch`, and portfolio queries. |
| **Safari** | In-OS browser window experience. |
| **Mail** | Compose and send messages directly via the Resend-backed Next.js Server Action. |
| **Calendar &amp; Contacts** | Calendar view and structured contact card details. |
| **Settings** | Manage Dr-D ID profile, appearance theme, wallpapers, activity monitor metrics, availability toggles, and system details. |
| **Socials &amp; Media** | Dedicated app windows for GitHub, LinkedIn, Instagram, Spotify, Discord, and X / Twitter. |
| **Trash** | Interactive dock trash bin with sound effects and state indicator. |

### Desktop &amp; Workspace Apps

Additional windows registered in `src/data/apps-registry.ts` and `src/components/desktop/WindowManager.tsx` include **Developer Workspace**, **Start Here**, **AboutMe.md**, **Achievements**, **Certificates.album**, **Experience**, **Resume.pdf**, **Preview** (PDF viewer built with `react-pdf`), and **About This Mac**.

> Desktop icon positions, widget positions, window geometry/maximization, and Control Center preferences persist automatically in `localStorage`.

---

## <img src="assets/icons/terminal.svg" width="20" height="20" align="absmiddle" alt="" /> Terminal Commands

Open the **Terminal** app from the Dock and try:

| Command | Action |
| :--- | :--- |
| `help` | List all available commands |
| `whoami` | Display owner profile, title, and bio |
| `skills` | Show categorized skills with ASCII proficiency bars |
| `projects` | Print projects with descriptions, stacks, GitHub, and live URLs |
| `education` | Show university, degree, timeline, and coursework |
| `experience` | List certifications and professional milestones |
| `resume` | Show resume overview and download path (`/resume.pdf`) |
| `contact` / `socials` | Display email, Discord, and social profile links |
| `achievements` | List campus ambassador appointments |
| `neofetch` | Print Dr-D OS system specifications with ASCII art |
| `motivation` | Show a random developer quote |
| `sudo hire shaurya` | Run the playful recruitment easter-egg script |
| `clear` | Clear the terminal output buffer |

---

## <img src="assets/icons/keyboard.svg" width="20" height="20" align="absmiddle" alt="" /> Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Cmd/Ctrl + Space` | Toggle Spotlight Search |
| `Cmd/Ctrl + K` | Toggle Command Palette |
| `Cmd/Ctrl + ,` | Open Settings |
| `Cmd/Ctrl + F` | Toggle Full Screen mode |
| `Cmd/Ctrl + Tab` | Cycle focus across open windows |
| `Cmd/Ctrl + M` | Minimize the focused window |
| `Cmd/Ctrl + W` / `Q` | Close / quit the focused window |
| `F3` or `Ctrl + Up` | Toggle Mission Control |
| `Cmd/Ctrl + Shift + D` | Trigger Developer Mode notification |
| `Cmd/Ctrl + Shift + R` | Trigger Recruiter Mode notification |
| `Esc` | Close Spotlight, Command Palette, or Mission Control |

---

## <img src="assets/icons/cpu.svg" width="20" height="20" align="absmiddle" alt="" /> Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `16.2.10` (App Router, Turbopack), React `19.2.4` |
| **Language** | TypeScript `^5` |
| **Styling** | Tailwind CSS `^4`, `@tailwindcss/typography` |
| **Animation** | Framer Motion `^12.42.2` |
| **State Management** | Zustand `^5.0.14` |
| **UI &amp; Media** | `lucide-react`, `react-draggable`, `react-resizable`, `react-markdown`, `react-pdf` |
| **Email** | Resend `^6.17.2` (via Next.js Server Action) |

---

## <img src="assets/icons/folder.svg" width="20" height="20" align="absmiddle" alt="" /> Project Structure

```text
D-os/
├── assets/
│   ├── homepage.png             # Desktop homepage screenshot
│   ├── lockscreen.png           # Lock screen screenshot
│   └── icons/                   # Custom SVG icons used in this README
├── public/
│   ├── albums/                  # Photos app album images
│   ├── brands/                  # Company & ambassador logos
│   ├── certifications/          # Certification emblems
│   ├── icons/                   # macOS-style dock & desktop app icons
│   ├── wallpapers/              # Additional desktop wallpapers
│   ├── mac_startup.mp3          # Boot startup audio
│   ├── resume.pdf               # Downloadable resume PDF
│   └── wallpaper.png            # Default desktop wallpaper
└── src/
    ├── app/
    │   ├── actions/contact.ts   # Resend email Server Action
    │   ├── globals.css          # Global & theme styling
    │   ├── layout.tsx           # Root layout, Geist fonts & metadata
    │   └── page.tsx             # Entry point mounting BootManager
    ├── components/
    │   ├── apps/                # All in-OS applications (Finder, Terminal, Mail, etc.)
    │   ├── boot/                # BootManager, BootScreen, DLogo, ShutdownScreen
    │   ├── desktop/             # MenuBar, Wallpaper, DesktopIcons, DesktopWidgets, Dock, WindowManager
    │   ├── icons/               # Reusable SVG brand icons
    │   ├── lock/                # LockScreen with clock, power menu & unlock flow
    │   └── overlays/            # SpotlightSearch, CommandPalette, ControlCenter, NotificationCenter
    ├── data/
    │   ├── apps-registry.ts     # Window dimensions & metadata registry
    │   └── portfolio-data.ts    # Personal info, projects, skills, experience & socials
    ├── hooks/useDraggable.ts    # Pointer drag helper with grid snapping
    ├── stores/                  # Zustand stores (workspace, finder, terminal)
    ├── types/index.ts           # Shared TypeScript interfaces
    └── utils/audio.ts           # Procedural Web Audio API sound manager
```

---

## <img src="assets/icons/rocket.svg" width="20" height="20" align="absmiddle" alt="" /> Getting Started

### Prerequisites

- **Node.js** 20+ recommended
- **npm** (or yarn / pnpm / bun)

### Installation

```bash
git clone https://github.com/dr5t/D-os.git
cd D-os
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Once the boot animation finishes, press `Enter` or click the avatar on the lock screen to enter the desktop.

### <img src="assets/icons/settings.svg" width="18" height="18" align="absmiddle" alt="" /> Environment Variables

To enable sending emails from the in-OS **Mail** app (`src/app/actions/contact.ts`), create a `.env.local` file in the project root:

```env
RESEND_API_KEY=re_your_api_key_here
RESEND_TO_EMAIL=you@example.com   # Optional; defaults to the configured portfolio address
```

### <img src="assets/icons/code.svg" width="18" height="18" align="absmiddle" alt="" /> Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |

### <img src="assets/icons/globe.svg" width="18" height="18" align="absmiddle" alt="" /> Local SSR Note

`src/components/apps/preview/PreviewApp.tsx` statically imports `react-pdf`, which references `DOMMatrix` at module evaluation time during Next.js server-side rendering in Node.js. If you encounter `ReferenceError: DOMMatrix is not defined` on `npm run dev`, load `PreviewApp` dynamically on the client (`next/dynamic` with `{ ssr: false }`) or provide a `DOMMatrix` polyfill in the Node runtime.

---

## <img src="assets/icons/user.svg" width="20" height="20" align="absmiddle" alt="" /> Author &amp; Links

**Shaurya Tiwari (Dr-D)** — B.Sc. IT student at Uttaranchal University, Dehradun | Full Stack Developer

<p>
  <a href="https://github.com/dr5t"><img src="assets/icons/github.svg" width="16" height="16" align="absmiddle" alt="" /> GitHub</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/dr5t"><img src="assets/icons/linkedin.svg" width="16" height="16" align="absmiddle" alt="" /> LinkedIn</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://x.com/harshu53206"><img src="assets/icons/x.svg" width="16" height="16" align="absmiddle" alt="" /> X / Twitter</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://instagram.com/dr.5_t"><img src="assets/icons/instagram.svg" width="16" height="16" align="absmiddle" alt="" /> Instagram</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://discord.gg/mQMcaJy2Xc"><img src="assets/icons/discord.svg" width="16" height="16" align="absmiddle" alt="" /> Discord</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://www.youtube.com/@dr.5t/videos"><img src="assets/icons/youtube.svg" width="16" height="16" align="absmiddle" alt="" /> YouTube</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="mailto:tiwarishaurya395@gmail.com"><img src="assets/icons/mail.svg" width="16" height="16" align="absmiddle" alt="" /> Email</a>
</p>
