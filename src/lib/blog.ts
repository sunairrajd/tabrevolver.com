export interface BlogStep {
  title: string;
  detail: string;
}

export interface BlogSectionImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  compact?: boolean;
}

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  /** Supports inline internal markdown links like [anchor text](/path) */
  paragraphs: string[];
  bullets?: string[];
  steps?: BlogStep[];
  table?: BlogTable;
  image?: BlogSectionImage;
  callout?: {
    title: string;
    body: string;
  };
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  featured?: boolean;
  category: string;
  tags: string[];
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    bio: string;
    initial: string;
  };
  coverImage: string;
  coverAlt: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedSlugs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-install-and-use-tab-rotator-in-microsoft-edge",
    featured: true,
    category: "Microsoft Edge",
    tags: ["Microsoft Edge", "Installation", "Monitors"],
    title: "How to Install and Use a Tab Rotator Add-In in Microsoft Edge",
    seoTitle: "Install Tab Revolver Add-In for Microsoft Edge (Setup Guide)",
    description:
      "Step-by-step guide to installing the Tab Revolver add-in on Microsoft Edge, setting fixed or per-tab intervals, keeping dashboards fresh, and running fullscreen monitors.",
    keywords: [
      "install revolver add in",
      "tab rotator edge extension",
      "tab rotator edge",
      "tab rotate edge",
      "how to use edge tab turner & rotator",
      "how do i automatically rotate through tabs on edge for a monitor",
      "tab rotate edge extension fullscreen local file",
    ],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    author: {
      name: "Rohan Deshmukh",
      role: "Browser Extensions Engineer",
      bio: "Works on Manifest V3 browser tooling, tab automation, and wallboard setups.",
      initial: "R",
    },
    coverImage: "/screenshots/ext/options-playlists.png",
    coverAlt:
      "Tab Revolver running inside Microsoft Edge showing Current Window tabs and rotation intervals",
    sections: [
      {
        id: "can-edge-rotate-tabs",
        heading: "Does Microsoft Edge run Chrome tab rotator add-ins?",
        paragraphs: [
          "Yes. Microsoft Edge runs on the same Chromium engine as Google Chrome, which means Manifest V3 extensions published on the Chrome Web Store install and run in Edge without any wrapper or compatibility tool. You do not need Google Chrome installed on the computer at all.",
          "People often look for a separate Microsoft Edge Add-ons download for [Tab Revolver](/), or wonder if an Edge add-in behaves differently from the Chrome version. Underneath, Edge uses the exact same `chrome.tabs`, `chrome.alarms`, and `chrome.storage` APIs. Once installed, the popup, keyboard shortcut, and settings behave the same way on Windows, macOS, and Linux.",
        ],
        callout: {
          title: "One Edge banner to click past the first time",
          body: "The first time you open a Chrome Web Store page inside Microsoft Edge, Edge shows a light bar across the top asking to Allow extensions from other stores. Click Allow once, then the Get / Add extension button turns blue.",
        },
      },
      {
        id: "how-to-install-edge",
        heading: "How to install the Tab Revolver add-in in Microsoft Edge",
        paragraphs: [
          "On a standard workstation or office display PC, installation takes less than a minute. If your company blocks public extension stores on a kiosk machine, you can also load the unpacked extension folder directly in Edge Developer mode.",
        ],
        steps: [
          {
            title: "Open the extension page in Microsoft Edge",
            detail:
              "Visit the Chrome Web Store link from the [Tab Revolver homepage](/) inside Microsoft Edge.",
          },
          {
            title: "Allow extensions from other stores and install",
            detail:
              "Click Allow on the top Edge permission bar if it appears, then click Add extension. Edge downloads the Manifest V3 package and registers its background service worker.",
          },
          {
            title: "Pin the icon to the Edge toolbar",
            detail:
              "Click the puzzle-piece Extensions button next to the address bar and click the eye icon beside Tab Revolver. Keeping it pinned lets you glance at open tabs and toggle rotation quickly.",
          },
          {
            title: "Alternative for locked-down kiosks: Load unpacked",
            detail:
              "Open edge://extensions/, flip on Developer mode in the left sidebar, click Load unpacked, and pick the extension folder. This works offline without store access.",
          },
        ],
      },
      {
        id: "configure-intervals",
        heading: "Setting Fixed vs. Custom intervals, shortcuts, and pinned tabs",
        paragraphs: [
          "Click the pinned Tab Revolver icon to open the popup, or press `Alt+Shift+T` on your keyboard to start and stop rotation immediately. At the top of the popup, the playlist selector defaults to Current Window and shows how many tabs are open in that specific Edge window.",
          "Below the selector, you get two timing tabs: Fixed interval and Custom interval. Fixed interval gives you one-click presets for 5s, 10s, and 30s, plus an Other input that takes any integer from 1 to 3,600 seconds (up to one hour per tab). Custom interval lets each open tab hold its own timer, which helps when one tab is a dense Power BI chart and the next is a simple server status badge. Read our guide on [saving multiple configs as playlists](/blog/do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge) if you switch between different tab sets during the week.",
        ],
        bullets: [
          "Per-window tracking: Rotation state is stored per browser window. You can start a 10-second loop on an external monitor window while your primary Edge window stays completely still.",
          "Skip pinned tabs: Turn on Skip pinned tabs in Settings if you keep Outlook, Teams, or an admin login pinned to the far left of the tab strip.",
          "Loop continuously or Only once: Use Loop continuously for unattended wallboards, or switch Rotation mode to Only once when stepping through a morning standup deck.",
        ],
        image: {
          src: "/screenshots/ext/popup-running.png",
          alt: "Tab Revolver popup running at a 10 second interval with Stop Rotation active",
          caption:
            "Tab Revolver popup actively rotating 4 tabs every 10 seconds in Microsoft Edge.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
      {
        id: "fullscreen-and-local-files",
        heading: "Running Edge in fullscreen and rotating local HTML files",
        paragraphs: [
          "For a clean monitor or TV display, open your tabs in one Edge window, start rotation, and press `F11` (or `Control+Command+F` on macOS) to enter fullscreen mode. Hiding the address bar and tab strip does not pause the service worker, so tabs keep cycling on schedule.",
          "Teams sometimes build internal status boards as static local files (`file:///C:/dashboards/status.html`) instead of hosting them on a web server. By default, Chromium blocks every browser extension from interacting with `file://` URLs. To include local files in rotation, open `edge://extensions/`, click Details under Tab Revolver, and toggle on Allow access to file URLs. For complete wallboard setups, see our [office TV dashboard slideshow guide](/blog/setup-office-tv-dashboard-slideshow-fullscreen).",
        ],
      },
      {
        id: "keep-dashboards-fresh",
        heading: "Keeping live charts and sessions from going stale",
        paragraphs: [
          "Web apps like Grafana, Datadog, and Google Analytics often throttle background JavaScript timers or log out an idle session after an hour. Inside Tab Revolver Settings under Rotations, turning on Refresh tab on rotation tells the extension to trigger a clean tab reload right as that tab rotates into view.",
          "One practical detail from how Chromium behaves: if Microsoft Edge's Sleeping Tabs feature has put a background tab to sleep to save RAM, the tab becomes discarded. When Tab Revolver lands on a sleeping or reloading tab, it waits for the tab to finish loading before attempting any scroll adjustments, so you do not end up staring at a half-rendered blank page. Still, for dedicated display PCs, turning off Edge's Sleeping Tabs (under `edge://settings/system`) prevents extra reload flicker between switches.",
        ],
        image: {
          src: "/screenshots/ext/options-settings.png",
          alt: "Tab Revolver Settings panel showing Skip pinned tabs, Refresh tab on rotation, Rotation mode, and Auto-start rotation",
          caption: "Rotations and Startup settings inside Tab Revolver options.",
          width: 1660,
          height: 1040,
        },
      },
      {
        id: "permissions-and-troubleshooting",
        heading: "Permissions explained and common Edge troubleshooting",
        paragraphs: [
          "Before rolling out an add-in on company computers, IT admins usually check `manifest.json` to see what permissions the extension asks for. Tab Revolver requests five standard Manifest V3 permissions, each tied to one specific behavior:",
        ],
        table: {
          headers: ["Permission", "Why Tab Revolver needs it", "What happens without it"],
          rows: [
            ["tabs", "Reads open tabs in the active window and switches focus on timer", "Cannot cycle between tabs"],
            ["alarms", "Schedules reliable wake-ups for intervals of 30 seconds or longer", "Service worker sleeps and stops rotating"],
            ["storage", "Saves your interval, skip-pinned, and startup preferences", "Settings reset every browser restart"],
            ["activeTab / scripting", "Applies saved per-tab scroll positions when a tab opens", "Tall pages stay stuck at the top header"],
          ],
        },
        bullets: [
          "Nothing happens when clicking Start Rotation: Make sure the active Edge window has at least two rotatable tabs (remember that pinned tabs are excluded if Skip pinned tabs is checked).",
          "Internal Edge pages do not open in playlists: Chromium prevents extensions from opening `edge://` or `chrome://` URLs programmatically, so stick to `https://`, `http://`, or allowed `file:///` pages.",
          "Want to check every feature side by side? Visit the [main features overview](/#features) or browse all [tab rotation guides](/blog).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a plugin for Edge rotate between tabs every 10 seconds?",
        answer:
          "Yes. In Tab Revolver, click the 10s preset button in the popup (or enter any custom number between 1 and 3,600 seconds) and click Start Rotation. The extension switches tabs every 10 seconds until you click Stop Rotation or press Alt+Shift+T.",
      },
      {
        question: "Does Tab Revolver work in Microsoft Edge on both Windows and Mac?",
        answer:
          "Yes. The same Manifest V3 extension runs identically on Microsoft Edge for Windows, macOS, and Linux, and the Alt+Shift+T shortcut works on all three.",
      },
      {
        question: "What happens if I minimize Edge or work in another window?",
        answer:
          "Rotation runs per window via the browser Alarms and Tabs APIs, so a dedicated Edge window on a second monitor keeps cycling even while you work in another window or app.",
      },
      {
        question: "Why won't my local file:/// tab reload or scroll during rotation?",
        answer:
          "Chromium browsers block extension access to local file URLs by default. Go to edge://extensions/, open Details for Tab Revolver, and enable Allow access to file URLs.",
      },
    ],
    relatedSlugs: [
      "do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge",
      "setup-office-tv-dashboard-slideshow-fullscreen",
    ],
  },
  {
    slug: "do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge",
    category: "Guides",
    tags: ["Google Chrome", "Microsoft Edge", "Comparison"],
    title: "Do You Need an Extension to Rotate Tabs Automatically in Chrome or Edge?",
    seoTitle: "Can Chrome or Edge Rotate Tabs Natively? (Extension vs Built-In)",
    description:
      "Why Google Chrome and Microsoft Edge lack native tab rotation, how Manifest V3 timers avoid sleeping, and how to save multiple configs as playlists.",
    keywords: [
      "do you need an extension to rotate tabs automatically or can browsers do it natively",
      "how to rotate a tab in chrome",
      "chrome extension to cycle through tabs",
      "can tab rotate have 2 different configs",
      "browser extension tab rotation",
    ],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    author: {
      name: "Hannah Lindqvist",
      role: "Workspace Systems Writer",
      bio: "Writes practical browser automation guides for operations and engineering teams.",
      initial: "H",
    },
    coverImage: "/screenshots/screen-4.png",
    coverAlt:
      "Tab Revolver custom intervals editor showing individual per-tab second timers and toggles",
    sections: [
      {
        id: "native-browser-support",
        heading: "Can Chrome or Edge auto-rotate tabs natively?",
        paragraphs: [
          "No. Neither Google Chrome nor Microsoft Edge has a built-in setting, kiosk flag, or `chrome://flags` experiment that cycles through open tabs on a timer. If you search browser settings for tab rotation, the closest things you will find are manual shortcuts (`Ctrl+Tab`) and Memory Saver / Sleeping Tabs, which actually put background tabs to sleep rather than bringing them forward.",
          "That is why teams running monitoring screens end up either writing fragile OS macros or installing a dedicated browser extension like [Tab Revolver](/). Built-in kiosk flags (`--kiosk`) only lock a single page fullscreen; they do not rotate across multiple tabs.",
        ],
      },
      {
        id: "compare-methods",
        heading: "Comparing native shortcuts, OS key macros, and Manifest V3 extensions",
        paragraphs: [
          "Before installing an extension, developers often test quick hacks like pasting a `setInterval` snippet into DevTools or running an AutoHotkey / AppleScript loop that sends `Ctrl+Tab` every 30 seconds. Those workarounds tend to break as soon as the monitor runs unattended for a few hours:",
        ],
        table: {
          headers: ["Approach", "Requires focus?", "Survives page reload?", "Supports per-tab speeds?"],
          rows: [
            ["Manual Ctrl+Tab", "Yes (human needed)", "Yes", "No"],
            ["OS macro / AutoHotkey", "Yes (breaks if another app opens)", "Yes", "No (fixed loop only)"],
            ["DevTools JS snippet", "No", "No (dies on refresh or redirect)", "No"],
            ["Tab Revolver (Manifest V3)", "No (scoped per window)", "Yes", "Yes (Fixed or Custom)"],
          ],
        },
      },
      {
        id: "why-extensions-win",
        heading: "How a Manifest V3 tab rotator avoids sleeping in Chrome",
        paragraphs: [
          "One real engineering problem with Manifest V3 extensions in Chrome and Edge is that background service workers shut down after roughly 30 seconds of inactivity. Older Manifest V2 extensions relied on persistent background pages with a single `setInterval`, which broke when Google migrated the store to Manifest V3.",
          "Inside [Tab Revolver](/#features), rotation uses a hybrid scheduler. For short intervals under 30 seconds (such as 5s, 10s, or 15s), the service worker runs crisp `setTimeout` ticks so transitions land on the exact second. For intervals of 30 seconds or longer, it schedules a one-shot `chrome.alarms` wake-up alongside a 1-minute fallback alarm. Even if Chrome suspends the worker between long 2-minute analytics tabs, the alarm wakes the worker cleanly right on time.",
        ],
        bullets: [
          "Does not inject timers into third-party websites, so strict Content Security Policy headers on banking, AWS, or Stripe dashboards never block it.",
          "Keeps each browser window independent so background work never disrupts your active display window.",
          "Starts and stops instantly with Alt+Shift+T.",
        ],
      },
      {
        id: "multiple-configs-playlists",
        heading: "Can you save 2 or more different tab rotation configs?",
        paragraphs: [
          "Yes, and this is usually where basic tab rotators fall short. Most single-purpose extensions store one global timer in local storage. If you need 15-second rotations for incident triage in the morning and 90-second rotations for executive KPIs in the afternoon, you have to retype the number and reopen your tabs every time.",
          "In Tab Revolver, you can save your Current Window as a named Playlist with its own list of URLs and per-tab second durations. Keep one config called DevOps Alerts and a second config called Weekly Metrics, then switch between them directly from the popup dropdown. If you deploy on Microsoft Edge, check our [Edge add-in installation walkthrough](/blog/how-to-install-and-use-tab-rotator-in-microsoft-edge), or see our [TV wallboard guide](/blog/setup-office-tv-dashboard-slideshow-fullscreen) for auto-boot setups.",
        ],
        image: {
          src: "/screenshots/ext/popup-custom.png",
          alt: "Tab Revolver popup Custom interval tab displaying individual second boxes for 5 tabs",
          caption:
            "Custom interval view in the Tab Revolver popup showing individual timers per tab.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
      {
        id: "how-to-rotate-chrome",
        heading: "How to rotate tabs in Chrome in under a minute",
        paragraphs: [
          "Whether you run Google Chrome, Microsoft Edge, Brave, or Arc, setup takes three steps (also summarized on the [how it works section](/#how-it-works)):",
        ],
        steps: [
          {
            title: "Install Tab Revolver from the Chrome Web Store",
            detail:
              "Click Add to Chrome on the official listing and pin the extension icon to your toolbar.",
          },
          {
            title: "Choose Current Window or a saved playlist",
            detail:
              "Leave the dropdown on Current Window to cycle open tabs, or pick a saved playlist if you have multiple configurations.",
          },
          {
            title: "Pick Fixed or Custom interval and click Start Rotation",
            detail:
              "Select 5s, 10s, 30s, or enter any custom number of seconds, then click Start Rotation (or press Alt+Shift+T).",
          },
        ],
        image: {
          src: "/screenshots/ext/popup-fixed.png",
          alt: "Tab Revolver popup Fixed interval tab set to 30 seconds with Start Rotation button",
          caption:
            "Fixed interval presets (5s, 10s, 30s, other) and Start Rotation button.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
      {
        id: "sync-and-edge-cases",
        heading: "Syncing configs across devices and handling tricky tabs",
        paragraphs: [
          "Core preferences such as your default rotation interval, interval mode, Skip pinned tabs setting, and Startup Playlist live in `chrome.storage.sync`. If you sign into the same Chrome or Edge browser profile on two computers, those preferences follow you automatically. Signing in inside Tab Revolver also syncs full named playlists across machines, which helps when you edit a URL list at your desk and want it running on a conference-room display.",
          "There are a few browser rules worth knowing up front so you do not waste time debugging them. Extensions in Chrome and Edge cannot open or script internal `chrome://` or `edge://` settings pages, so Tab Revolver skips those URLs when launching a playlist. Also, if a background tab was discarded by Chrome Memory Saver, the extension waits until that tab finishes reloading before running any scroll jump.",
        ],
        bullets: [
          "Rotating a single tab? Use Refresh tab on rotation with a 30s or 60s timer if you only need an auto-refreshing monitor, though rotation works best with 2 or more open tabs.",
          "Need a single pass instead of an endless loop? Change Rotation mode from Loop continuously to Only once in Settings.",
          "Compare all options on our [features section](/#features) or read the [TV wallboard checklist](/blog/setup-office-tv-dashboard-slideshow-fullscreen).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a chrome://flags option to auto-switch tabs?",
        answer:
          "No. Neither chrome://flags nor edge://flags has a native tab rotator setting. You need an extension built on the browser Tabs API.",
      },
      {
        question: "Can I have different rotation speeds for two different sets of tabs?",
        answer:
          "Yes. Save each set of URLs and durations as its own Playlist in Tab Revolver so you can switch between separate configurations in one click.",
      },
      {
        question: "Does Tab Revolver rotate tabs across all open Chrome windows?",
        answer:
          "By default it rotates only the window where you started it, so other browser windows you are actively working in are not interrupted.",
      },
    ],
    relatedSlugs: [
      "how-to-install-and-use-tab-rotator-in-microsoft-edge",
      "setup-office-tv-dashboard-slideshow-fullscreen",
    ],
  },
  {
    slug: "setup-office-tv-dashboard-slideshow-fullscreen",
    category: "Dashboards & TVs",
    tags: ["Dashboards & TVs", "Google Chrome", "Microsoft Edge"],
    title: "How to Set Up an Office TV Dashboard Slideshow in Fullscreen",
    seoTitle: "Office TV & Wallboard Tab Slideshow Setup | Tab Revolver",
    description:
      "Configure Chrome or Microsoft Edge for an unattended office TV or NOC wallboard using Tab Revolver Startup Playlists, auto-reload, and per-tab scroll positions.",
    keywords: [
      "revolver tabs tv",
      "google chrome revolver extension setup for site carousel",
      "tab revolver – auto rotate tabs for slideshow browsing",
      "revolver tabs extension download",
      "tab rotate edge extension fullscreen local file",
    ],
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    author: {
      name: "Daniela Morales",
      role: "IT & Wallboard Ops Specialist",
      bio: "Designs unattended monitoring displays, reception signage, and NOC TV setups.",
      initial: "D",
    },
    coverImage: "/screenshots/ext/options-settings.png",
    coverAlt:
      "Tab Revolver Rotations and Startup settings including Auto-start rotation and Loop continuously",
    sections: [
      {
        id: "wallboard-checklist",
        heading: "Why most office TV carousels break after a day",
        paragraphs: [
          "Anyone who has plugged a stick PC or Mac mini into a wall-mounted TV knows the three ways browser carousels fall apart over a week. First, Windows Update or a power blip restarts the machine overnight and leaves you staring at an empty desktop. Second, a billing or analytics dashboard expires its session token and sits on a login screen. Third, a tall report opens at the very top while the chart your team actually watches sits 700 pixels further down the page.",
          "[Tab Revolver](/) addresses all three inside extension settings without requiring extra digital signage subscriptions or custom scripts. You can see common team setups on our [use cases page](/#use-cases).",
        ],
      },
      {
        id: "startup-playlist-setup",
        heading: "Configuring Startup Playlist and Auto-Start on Boot",
        paragraphs: [
          "Spend five minutes configuring startup recovery once so your display machine comes back on its own after any reboot:",
        ],
        steps: [
          {
            title: "Save your wallboard tabs as a Playlist",
            detail:
              "Open your Grafana, Stripe, GA4, or announcement pages in one browser window, save them as a named playlist (for example, Reception TV), and verify that none of the URLs are internal chrome:// or edge:// links.",
          },
          {
            title: "Enable Auto-start rotation and Startup Playlist",
            detail:
              "Open Tab Revolver Settings, scroll to Startup, choose your playlist under Startup Playlist, and flip on Auto-start rotation. The service worker reads those sync settings on browser launch and opens your tabs automatically.",
          },
          {
            title: "Turn on Refresh tab on rotation",
            detail:
              "Under Rotations, enable Refresh tab on rotation so live charts pull fresh data and keep session cookies active each time a tab becomes visible.",
          },
          {
            title: "Launch Chrome or Edge in fullscreen",
            detail:
              "Press F11 after launching, or add --start-fullscreen to your Windows startup shortcut target so the browser boots directly into edge-to-edge mode.",
          },
        ],
        image: {
          src: "/screenshots/ext/options-playlists.png",
          alt: "Tab Revolver options page listing open tabs in Current Window with 10 second intervals",
          caption:
            "Managing open tabs and interval type inside Tab Revolver options.",
          width: 1660,
          height: 1060,
        },
      },
      {
        id: "scroll-and-memory-tips",
        heading: "Scrolling tall reports and protecting display memory",
        paragraphs: [
          "When the KPI table you care about sits halfway down a long Notion doc or Grafana page, you can store a target scroll Y-offset per URL inside your playlist. Whenever Tab Revolver switches to that tab, it waits until the page finishes loading, clamps the target against the viewport height so it never overshoots on smaller TVs, and scrolls straight to the chart.",
          "If your display runs on an entry-level mini-PC with 4 GB or 8 GB of RAM, keep open tabs focused to the 4 to 8 dashboards people actually read, and mix shorter 15-second status pages with 60-second BI boards using Custom intervals. Pair that with Skip pinned tabs if IT keeps a remote management tab pinned in the corner.",
        ],
        table: {
          headers: ["Display Scenario", "Recommended Interval", "Key Settings"],
          rows: [
            ["Engineering NOC (Grafana + Uptime)", "15s status / 45s metrics", "Custom interval + Refresh tab on rotation"],
            ["Reception / Lobby Signage", "30s to 60s per slide", "Startup Playlist + Auto-start + F11 fullscreen"],
            ["Sales & Revenue Wallboard", "45s to 90s per board", "Refresh tab on rotation + Target scroll position"],
          ],
        },
        bullets: [
          "Disable OS sleep, screen lock, and HDMI power-saving timers on the display PC.",
          "Turn off Chrome Memory Saver or Edge Sleeping Tabs on dedicated TV machines so heavy BI tabs do not get discarded between rotations.",
          "New to Edge? Start with our [Microsoft Edge tab rotator install guide](/blog/how-to-install-and-use-tab-rotator-in-microsoft-edge), compare [native vs extension rotation](/blog/do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge), or review the [homepage FAQ](/#faq).",
        ],
      },
      {
        id: "os-kiosk-checklist",
        heading: "OS startup checklist for Windows, macOS, and Linux displays",
        paragraphs: [
          "Tab Revolver handles browser-side recovery once Chrome or Edge starts, so the only remaining piece is making sure your operating system actually opens the browser after a reboot without stalling on a login prompt.",
          "On Windows mini-PCs, place a shortcut to `msedge.exe` or `chrome.exe` inside `shell:startup` (`Win + R`, type `shell:startup`) and append `--start-fullscreen` to the Target field. On macOS, add Google Chrome or Microsoft Edge to System Settings under General > Login Items and turn off Reopen windows when logging back in if old crash dialogs ever block startup. On Ubuntu or Raspberry Pi OS, add a `.desktop` entry in `~/.config/autostart/` with `--start-fullscreen --noerrdialogs`.",
        ],
        callout: {
          title: "What if a TV dashboard gets stuck on an SSO login screen?",
          body: "Most SaaS dashboards expire sessions after 7 to 30 days even when refreshed regularly. Keep a small wireless keyboard paired to the display PC or bookmark the team SSO page as a pinned tab (with Skip pinned tabs enabled) so IT can re-authenticate in 10 seconds without rebuilding the playlist.",
        },
      },
    ],
    faqs: [
      {
        question: "Will Tab Revolver open my saved tabs automatically after a reboot?",
        answer:
          "Yes. As long as Chrome or Edge is set to launch when your OS boots, selecting a Startup Playlist and enabling Auto-start rotation will open those tabs and begin cycling them automatically.",
      },
      {
        question: "Can I scroll down to a specific chart on a long dashboard?",
        answer:
          "Yes. In your playlist tab settings, you can set a scroll position per URL so Tab Revolver jumps straight to that section when the tab becomes active.",
      },
      {
        question: "Does Tab Revolver work on one monitor while I use another monitor?",
        answer:
          "Yes. Rotation tracks each browser window separately, so a fullscreen window dragged onto a secondary TV cycles on its own while you work normally on your primary screen.",
      },
    ],
    relatedSlugs: [
      "how-to-install-and-use-tab-rotator-in-microsoft-edge",
      "do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  for (const post of BLOG_POSTS) {
    for (const tag of post.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags);
}
