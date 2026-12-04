export const SITE_URL = "https://tabrevolver.com";

export const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/tab-revolver-%E2%80%93-auto-rotat/ileggkkibledcbjfampjhcghkkinenjd";

export const VARIABL_URL = "https://variabl.co";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "timer" | "tv" | "layers" | "refresh" | "scroll" | "zap";
}

export const FEATURES: FeatureItem[] = [
  {
    id: "custom-speeds",
    title: "Custom Per-Tab Speeds",
    description:
      "Give detailed analytics 2 minutes while cycling status alerts every 15 seconds. Never get locked to a single rigid rotation timer.",
    iconName: "timer",
  },
  {
    id: "remote-tvs",
    title: "Remote Screens & Office TVs",
    description:
      "Pair with the Variabl app using a 6-digit PIN to display dashboards on Smart TVs and wallboards, and control rotation from anywhere.",
    iconName: "tv",
  },
  {
    id: "playlists",
    title: "Curated Tab Playlists",
    description:
      "Save sets of URLs into organized playlists for Daily Analytics, DevOps Status, or Reception Signage and switch between them in one click.",
    iconName: "layers",
  },
  {
    id: "auto-reload",
    title: "Auto-Reload Stale Pages",
    description:
      "Keep session cookies and live metrics fresh. Optionally reload each tab right before it appears so charts never go stale.",
    iconName: "refresh",
  },
  {
    id: "auto-scroll",
    title: "Smooth Auto-Scroll",
    description:
      "Automatically scroll long dashboards, reports, and wallboards from top to bottom before revolving to the next tab.",
    iconName: "scroll",
  },
  {
    id: "auto-start",
    title: "Auto-Start on Boot",
    description:
      "Resume revolving your playlists the moment Chrome or Edge launches—built for unattended office TVs, kiosks, and NOC monitors.",
    iconName: "zap",
  },
];

export interface UseCaseItem {
  emoji: string;
  title: string;
  description: string;
}

export const USE_CASES: UseCaseItem[] = [
  {
    emoji: "📊",
    title: "Executive & Business KPI Dashboards",
    description:
      "Cycle through Stripe revenue, Google Analytics 4, Salesforce pipelines, and support queues on a single dedicated monitor.",
  },
  {
    emoji: "🖥️",
    title: "DevOps, SRE & Server Monitoring",
    description:
      "Rotate through Grafana, Datadog alerts, AWS CloudWatch graphs, and UptimeRobot status pages without manual clicking.",
  },
  {
    emoji: "🏢",
    title: "Office Digital Signage & TV Wallboards",
    description:
      "Turn any Smart TV or lobby monitor into digital signage displaying company announcements, visitor welcomes, and schedules.",
  },
  {
    emoji: "📈",
    title: "Marketing & PPC Campaign Reviews",
    description:
      "Continuously revolve tab pages for Google Ads ROAS, Meta campaigns, Search Console rankings, and live conversion feeds.",
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  initial: string;
  source: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Really useful for monitoring multiple tabs without constantly clicking around. Simple to set up and does exactly what it says. Works well for dashboards and long-running pages.",
    author: "Snehal Raju Dongre",
    initial: "S",
    source: "Verified User • Chrome Web Store",
  },
  {
    quote:
      "We run this on two 55-inch wallboards in our engineering bay cycling through Grafana, Sentry, and release pipelines. Set-and-forget reliability.",
    author: "Marcus Chen",
    initial: "M",
    source: "Verified User • Chrome Web Store",
  },
  {
    quote:
      "Being able to give our analytics tab 45 seconds and our uptime monitor 15 seconds makes all the difference. Clean UI and zero memory bloat.",
    author: "Elena Rostova",
    initial: "E",
    source: "Verified User • Chrome Web Store",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What does Tab Revolver do and how does it work?",
    answer:
      "Tab Revolver is a lightweight browser extension that automatically cycles through your open tabs or saved URL playlists at predefined time intervals—turning Chrome or Edge into a hands-free dashboard slideshow.",
  },
  {
    question: "How do I auto-rotate tabs in Google Chrome and Microsoft Edge?",
    answer:
      "Install Tab Revolver from the Chrome Web Store (Microsoft Edge supports Chrome extensions natively). Open the dashboards or websites you want to display, set your rotation interval (e.g. 15s or 30s), and click Start.",
  },
  {
    question: "Does Tab Revolver work across Chrome, Edge, and Brave?",
    answer:
      "Yes. Tab Revolver is built on modern Manifest V3 APIs and works seamlessly across Google Chrome, Microsoft Edge, Brave, Arc, and other Chromium-based browsers.",
  },
  {
    question: "Can I set different intervals for each individual tab?",
    answer:
      "Yes. Unlike older tab rotator extensions that force a single global timer, Tab Revolver lets you customize the duration per tab—for example, 2 minutes on complex analytics and 15 seconds on uptime status.",
  },
  {
    question: "Can I use Tab Revolver on office TVs and wallboards?",
    answer:
      "Absolutely. Pair Tab Revolver with the Variabl app (variabl.co) using a 6-digit PIN to push playlists to Smart TVs and unattended wallboards and control rotation remotely.",
  },
  {
    question: "Can it auto-scroll long pages or auto-refresh stale dashboards?",
    answer:
      "Yes. You can enable smooth auto-scrolling for tall reports and optional auto-reload before a tab becomes active so live metrics and session tokens never go stale.",
  },
];
