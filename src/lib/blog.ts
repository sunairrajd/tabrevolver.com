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

export interface BlogSection {
  id: string;
  heading: string;
  /** Supports inline internal markdown links like [anchor text](/path) */
  paragraphs: string[];
  bullets?: string[];
  steps?: BlogStep[];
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
    readTime: "5 min read",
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
          "Yes. Because Microsoft Edge runs on Chromium, it installs and runs Manifest V3 extensions from the Chrome Web Store directly, including [Tab Revolver](/). You do not need Google Chrome installed on the machine.",
          "If you are setting up a wall monitor, a kiosk, or a second screen for Grafana, Power BI, or UptimeRobot, the extension works right out of the box in Edge with zero extra software.",
        ],
        callout: {
          title: "One banner to watch for in Edge",
          body: "When you visit the Chrome Web Store in Microsoft Edge for the first time, Edge shows a bar at the top asking to Allow extensions from other stores. Click Allow once, then click Add extension.",
        },
      },
      {
        id: "how-to-install-edge",
        heading: "How to install the Tab Revolver add-in in Microsoft Edge",
        paragraphs: [
          "You can install Tab Revolver in under a minute from the store, or load it manually on locked-down office machines:",
        ],
        steps: [
          {
            title: "Open the Tab Revolver store page in Edge",
            detail:
              "Go to the Chrome Web Store listing linked from the [Tab Revolver homepage](/) using Microsoft Edge.",
          },
          {
            title: "Approve store extensions and click Get",
            detail:
              "Click Allow extensions from other stores if prompted, then confirm Add extension. Edge installs the Manifest V3 service worker automatically.",
          },
          {
            title: "Pin the icon to your Edge toolbar",
            detail:
              "Click the Extensions puzzle icon next to the address bar and click the eye icon beside Tab Revolver so the popup stays visible.",
          },
          {
            title: "Optional: Load unpacked on offline kiosks",
            detail:
              "If your IT policy blocks web store downloads, open edge://extensions/, turn on Developer mode in the left sidebar, click Load unpacked, and select the extension folder.",
          },
        ],
      },
      {
        id: "configure-intervals",
        heading: "Using Fixed vs. Custom intervals, shortcuts, and pinned tabs",
        paragraphs: [
          "Click the toolbar icon to open the popup, or press Alt+Shift+T anywhere in Edge to start or stop rotation without touching the mouse. Inside the popup you have quick presets for 05s, 10s, and 30s, plus an Other field that accepts any duration from 1 to 3,600 seconds.",
          "If all your tabs need different reading times, switch from Fixed interval to Custom interval. You can also check our guide on [saving two or more separate tab configs](/blog/do-you-need-an-extension-to-rotate-tabs-in-chrome-and-edge) if you switch between different sets of dashboards during the week.",
        ],
        bullets: [
          "Per-window isolation: Tab Revolver tracks rotation separately for each Edge window. You can rotate dashboards on your external monitor while keeping your main browser window still.",
          "Skip pinned tabs: Open Settings and enable Skip pinned tabs if you keep Outlook, Slack, or an admin console pinned on the left.",
          "Loop continuously or Only once: Use continuous looping for wallboards, or Only once when stepping through a morning review.",
        ],
        image: {
          src: "/screenshots/ext/popup-running.png",
          alt: "Tab Revolver popup running at a 10 second interval with Stop Rotation active",
          caption: "Tab Revolver popup actively rotating 4 tabs every 10 seconds in Microsoft Edge.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
      {
        id: "fullscreen-and-local-files",
        heading: "Running Edge in fullscreen and rotating local HTML files",
        paragraphs: [
          "Once your tabs are rotating, press F11 in Microsoft Edge to hide the address bar and tab strip. Rotation continues in the background while your dashboards fill the screen.",
          "If your monitor needs to cycle through local HTML files (file:/// paths) alongside web URLs, open edge://extensions/, click Details on Tab Revolver, and turn on Allow access to file URLs. Without that permission toggle, Chromium blocks extensions from switching to or scrolling local files. For full unattended TV setups, read our [office TV dashboard slideshow guide](/blog/setup-office-tv-dashboard-slideshow-fullscreen).",
        ],
      },
      {
        id: "keep-dashboards-fresh",
        heading: "Keeping live charts and sessions from going stale",
        paragraphs: [
          "Long-running analytics tabs often freeze or log out when they sit inactive. In the Tab Revolver popup (or inside Settings under Rotations), toggle Refresh tab on rotation. Right before Edge switches to the next tab, the extension triggers a clean tab reload so your charts and session cookies stay up to date.",
        ],
        image: {
          src: "/screenshots/ext/options-settings.png",
          alt: "Tab Revolver Settings panel showing Skip pinned tabs, Refresh tab on rotation, Rotation mode, and Auto-start rotation",
          caption: "Rotations and Startup settings inside Tab Revolver options.",
          width: 1660,
          height: 1040,
        },
      },
    ],
    faqs: [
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
    readTime: "4 min read",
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
          "No. Neither Google Chrome nor Microsoft Edge has a built-in setting, experimental flag, or kiosk flag that cycles through open tabs on a timer.",
          "Both browsers include keyboard shortcuts like Ctrl+Tab to jump tabs manually, and Chrome has Memory Saver to sleep inactive tabs, which is the opposite of what you want on a live monitor. To rotate tabs hands-free, you need a dedicated extension like [Tab Revolver](/).",
        ],
      },
      {
        id: "why-extensions-win",
        heading: "Why a Manifest V3 extension beats bookmarklets and key macros",
        paragraphs: [
          "People often try two workarounds before installing an extension: pasting a JavaScript timer into DevTools, or running an AutoHotkey / OS script that presses Ctrl+Tab every 30 seconds. Both fail quickly. Page scripts die the moment a dashboard refreshes or redirects, and OS key macros hijack whatever window you happen to be typing in.",
          "Under the hood, [Tab Revolver](/#features) uses a hybrid Manifest V3 scheduler: crisp sub-30-second timers in the service worker paired with chrome.alarms for longer intervals and a 1-minute fallback alarm. That keeps rotation steady even when the browser puts background workers to sleep, without injecting scripts into your pages.",
        ],
        bullets: [
          "Works on strict enterprise dashboards (Grafana, Datadog, Stripe, AWS) that block inline scripts.",
          "Stays scoped to the specific browser window you started it in.",
          "Toggle anytime with Alt+Shift+T without hunting for the toolbar icon.",
        ],
      },
      {
        id: "multiple-configs-playlists",
        heading: "Can you save 2 or more different tab rotation configs?",
        paragraphs: [
          "Yes. Older tab rotators stored a single global interval in browser storage, forcing you to reconfigure everything whenever you switched tasks. In Tab Revolver, you can save your Current Window as a named Playlist with its own URLs and per-tab timings.",
          "For example, keep one playlist for Morning Standup (60s on Jira, 45s on Sales KPIs) and another for On-Call Triage (10s on Uptime, 30s on Error Logs). Pick whichever config you need from the popup dropdown, or pair it with our [Edge installation guide](/blog/how-to-install-and-use-tab-rotator-in-microsoft-edge) and [fullscreen TV playbook](/blog/setup-office-tv-dashboard-slideshow-fullscreen).",
        ],
        image: {
          src: "/screenshots/ext/popup-custom.png",
          alt: "Tab Revolver popup Custom interval tab displaying individual second boxes for 5 tabs",
          caption: "Custom interval view in the Tab Revolver popup showing individual timers per tab.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
      {
        id: "how-to-rotate-chrome",
        heading: "How to start rotating tabs in Chrome in under a minute",
        paragraphs: [
          "If you use Google Chrome, Brave, or another Chromium browser, setup takes three quick steps (also shown on the [how it works section](/#how-it-works)):",
        ],
        steps: [
          {
            title: "Install Tab Revolver from the Chrome Web Store",
            detail:
              "Click Add to Chrome on the store page and pin the extension to your toolbar.",
          },
          {
            title: "Open your tabs or select a saved playlist",
            detail:
              "Leave it on Current Window to rotate whatever tabs are open, or choose a saved playlist from the dropdown.",
          },
          {
            title: "Click Start Rotation (or press Alt+Shift+T)",
            detail:
              "Your tabs begin cycling automatically. Click Stop Rotation whenever you want to pause.",
          },
        ],
        image: {
          src: "/screenshots/ext/popup-fixed.png",
          alt: "Tab Revolver popup Fixed interval tab set to 30 seconds with Start Rotation button",
          caption: "Fixed interval presets (5s, 10s, 30s, other) and Start Rotation button.",
          width: 780,
          height: 1060,
          compact: true,
        },
      },
    ],
    faqs: [
      {
        question: "Is there a chrome://flags option to auto-switch tabs?",
        answer:
          "No. Neither chrome://flags nor edge://flags has a native tab rotator setting. You need an extension built on the browser Tabs API.",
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
    readTime: "4 min read",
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
          "Anyone who has plugged a mini-PC into an office TV knows the three ways wallboards fail: Windows or macOS reboots overnight and leaves an empty desktop, a dashboard session times out, or a tall page sits stuck at the header while the real chart is 600 pixels lower.",
          "[Tab Revolver](/) handles all three directly inside the extension settings, without needing external kiosk software. Check the full [use cases overview](/#use-cases) to see common team setups.",
        ],
      },
      {
        id: "startup-playlist-setup",
        heading: "Configuring Startup Playlist and Auto-Start on Boot",
        paragraphs: [
          "Set up your wallboard browser once so it recovers automatically after power outages or OS updates:",
        ],
        steps: [
          {
            title: "Save your wallboard tabs as a Playlist",
            detail:
              "Open your Grafana, Stripe, GA4, or announcement pages in one window, click Save in the Tab Revolver popup, and name the playlist (for example, Reception TV).",
          },
          {
            title: "Pick your Startup Playlist in Settings",
            detail:
              "Open Tab Revolver Settings, scroll to Startup, choose your playlist under Startup Playlist, and check Auto-start rotation.",
          },
          {
            title: "Enable Refresh tab on rotation",
            detail:
              "Turn on Refresh tab on rotation so live charts fetch fresh data right before appearing on screen.",
          },
          {
            title: "Launch Chrome or Edge in fullscreen",
            detail:
              "Press F11 (or add --start-fullscreen to your startup shortcut) so the browser opens edge-to-edge without toolbars.",
          },
        ],
        image: {
          src: "/screenshots/ext/options-playlists.png",
          alt: "Tab Revolver options page listing open tabs in Current Window with 10 second intervals",
          caption: "Managing open tabs and interval type inside Tab Revolver options.",
          width: 1660,
          height: 1060,
        },
      },
      {
        id: "scroll-and-memory-tips",
        heading: "Scrolling tall reports and protecting battery or memory",
        paragraphs: [
          "When a KPI table or Grafana panel sits halfway down a page, you can save a target scroll position per tab inside your Tab Revolver playlist. Each time that tab rotates into view, the extension scrolls directly to your chosen Y-offset instead of leaving it at the top.",
          "If you are running Edge or Chrome on a compact stick PC or Raspberry Pi, combine Custom intervals (for example, 15s on lightweight status pages and 60s on heavy BI charts) with Skip pinned tabs so background admin pages never steal screen time. New to Edge setup? Follow our [Microsoft Edge tab rotator guide](/blog/how-to-install-and-use-tab-rotator-in-microsoft-edge) first, or read all [frequently asked questions](/#faq).",
        ],
        bullets: [
          "Disable OS sleep and screen saver on the display machine so the HDMI output stays awake.",
          "Keep Refresh tab on rotation enabled for pages that expire auth tokens.",
          "Use the [Tab Revolver blog](/blog) guides whenever you onboard a new wallboard screen.",
        ],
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
