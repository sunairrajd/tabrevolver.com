import type { Metadata } from "next";
import { SITE_URL, type FeatureItem, type UseCaseItem, type FaqItem, type TestimonialItem } from "./constants";

export type Locale = "en" | "ja" | "es" | "pt";

export const LOCALES: Locale[] = ["en", "ja", "es", "pt"];

export const LOCALE_LABELS: Record<Locale, { short: string; native: string; path: string; ogLocale: string }> = {
  en: { short: "EN", native: "English", path: "/", ogLocale: "en_US" },
  ja: { short: "日本語", native: "日本語", path: "/ja", ogLocale: "ja_JP" },
  es: { short: "ES", native: "Español", path: "/es", ogLocale: "es_ES" },
  pt: { short: "PT", native: "Português", path: "/pt", ogLocale: "pt_BR" },
};

export interface LocaleDictionary {
  lang: Locale;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    features: string;
    howItWorks: string;
    useCases: string;
    faq: string;
    blog: string;
    cta: string;
  };
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    ratingText: string;
    usersText: string;
    browsersText: string;
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    manualTitle: string;
    manualDesc: string;
    manualBullets: string[];
    autoTitle: string;
    autoDesc: string;
    autoBullets: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  screenshots: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    tabs: {
      id: string;
      label: string;
      title: string;
      description: string;
      src: string;
      alt: string;
    }[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: { step: string; title: string; desc: string }[];
  };
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
    playLabel: string;
  };
  useCases: {
    eyebrow: string;
    title: string;
    items: UseCaseItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  finalCta: {
    badge: string;
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    storeLink: string;
  };
  demo: {
    activeTabLabel: (index: number, total: number) => string;
    rotatingEvery: (sec: number) => string;
    paused: string;
    streamTitle: string;
    streamSubtitle: string;
  };
}

export const DICTIONARIES: Record<Locale, LocaleDictionary> = {
  en: {
    lang: "en",
    seo: {
      title: "Tab Revolver – Tab Rotator & Auto-Rotate for Chrome & Edge",
      description:
        "Install the Tab Revolver add-on for Chrome & Edge. A fast tab rotator extension to auto-rotate tabs, cycle dashboards in fullscreen, and power office TVs.",
      keywords: [
        "tab revolver",
        "tab rotator",
        "tab rotator edge extension",
        "install revolver add in",
        "auto rotate tabs",
        "revolver tabs extension",
        "chrome tab rotator",
        "rotate tabs in edge",
        "browser extension tab rotation",
      ],
    },
    nav: {
      features: "Features",
      howItWorks: "How it works",
      useCases: "Use Cases",
      faq: "FAQ",
      blog: "Blog",
      cta: "Add to Chrome & Edge",
    },
    hero: {
      badge: "Chrome & Microsoft Edge Add-On • Manifest V3",
      h1: "Revolve tabs & dashboards on autopilot.",
      subtitle:
        "A lightweight tab rotator extension for Chrome and Microsoft Edge. Automatically cycle through open tabs at custom speeds, auto-reload stale dashboards, and run fullscreen slideshows on any monitor or TV.",
      primaryCta: "Install Free on Chrome & Edge",
      secondaryCta: "See how it works",
      ratingText: "on Chrome Web Store",
      usersText: "active users",
      browsersText: "Works on Chrome, Edge & Brave",
    },
    comparison: {
      eyebrow: "Why Choose Tab Revolver",
      title: "Stop clicking around between dashboards",
      subtitle:
        "Browsers don't include a native tab rotator. Switching tabs manually breaks focus and fails on shared monitors—let Tab Revolver cycle your screens automatically.",
      manualTitle: "Manual Tab Switching",
      manualDesc:
        "Clicking tabs throughout the day drains focus, causes missed alerts, and does not work on unattended TVs or kiosks.",
      manualBullets: [
        "Repetitive manual clicking to check metrics",
        "Stale dashboards with expired session cookies",
        "Cannot power unattended office wallboards",
      ],
      autoTitle: "Tab Revolver Automation",
      autoDesc:
        "Configure per-tab durations once and let Tab Revolver rotate your browser hands-free for monitoring, analytics, and fullscreen TVs.",
      autoBullets: [
        "Custom duration per individual tab",
        "Auto-reload on rotation so data stays fresh",
        "Auto-scroll long pages & auto-start on boot",
      ],
    },
    features: {
      eyebrow: "Features",
      title: "Everything you need for hands-free tab rotation",
      subtitle:
        "Built on modern Manifest V3 APIs for ultra-low memory usage and complete control over how your tabs revolve.",
      items: [
        {
          id: "custom-speeds",
          title: "Custom Per-Tab Speeds",
          description:
            "Give detailed analytics 2 minutes while cycling status alerts every 15 seconds. Never get locked to a single rigid rotation timer.",
          iconName: "timer",
        },
        {
          id: "remote-tvs",
          title: "Office TVs & Fullscreen Monitors",
          description:
            "Press F11 for fullscreen and turn any connected Smart TV, kiosk, or lobby monitor into a self-running dashboard display.",
          iconName: "tv",
        },
        {
          id: "playlists",
          title: "Multiple Configs & Playlists",
          description:
            "Save separate tab configs as playlists for Daily Analytics, DevOps Status, or Reception Signage and switch between them in one click.",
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
      ],
    },
    screenshots: {
      eyebrow: "Inside the Extension",
      title: "Designed for speed & clarity",
      subtitle:
        "Explore the extension popup, per-tab interval editor, saved playlists, and multi-device sync.",
      badge: "Chrome Web Store",
      tabs: [
        {
          id: "auto-rotate",
          label: "Extension Popup",
          title: "Auto-rotate tabs in one click",
          description:
            "Switch between fixed intervals (5s, 10s, 30s) or custom per-tab schedules directly from the Chrome & Edge toolbar.",
          src: "/screenshots/screen-3.png",
          alt: "Tab Revolver Chrome extension popup showing fixed and custom interval rotation controls",
        },
        {
          id: "custom-intervals",
          label: "Custom Intervals",
          title: "Set custom intervals per tab",
          description:
            "Assign exact durations in seconds to each URL in your playlist and toggle individual tabs on or off anytime.",
          src: "/screenshots/screen-4.png",
          alt: "Tab Revolver custom intervals per tab editor showing individual second timers",
        },
        {
          id: "playlists",
          label: "Tab Playlists",
          title: "Save tabs as reusable playlists",
          description:
            "Organize dashboards for Growth Initiatives, Scorecards, Launch Plans, or Announcements and launch them in one click.",
          src: "/screenshots/screen-1.png",
          alt: "Tab Revolver saved playlists grid with preview, rename, and duplicate options",
        },
        {
          id: "sync",
          label: "Device Sync",
          title: "Sync playlists across devices",
          description:
            "Sign in to sync your saved tab playlists between your workstation, laptop, and office TVs.",
          src: "/screenshots/screen-2.png",
          alt: "Tab Revolver extension syncing playlists across devices and web app",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Setup in Under 60 Seconds",
      title: "How to install and rotate tabs in Chrome & Edge",
      steps: [
        {
          step: "1",
          title: "Install the Add-On in One Click",
          desc: "Download Tab Revolver from the Chrome Web Store. Microsoft Edge supports it natively—just click Add Extension.",
        },
        {
          step: "2",
          title: "Pick Tabs & Intervals",
          desc: "Open your dashboards or local files and set how many seconds each tab should stay on screen.",
        },
        {
          step: "3",
          title: "Revolve on Autopilot",
          desc: "Click Start Rotation (and press F11 for fullscreen) to turn your monitor or office TV into a continuous slideshow.",
        },
      ],
    },
    video: {
      eyebrow: "Demo Video",
      title: "Watch Tab Revolver in action",
      subtitle:
        "See how to set rotation intervals, switch playlists, and cycle browser tabs hands-free in under two minutes.",
      playLabel: "Play Tab Revolver demo video",
    },
    useCases: {
      eyebrow: "Everyday Workflows",
      title: "Built for teams, ops & wallboards",
      items: [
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
      ],
    },
    testimonials: {
      eyebrow: "Trusted by 9,000+ Users",
      title: "What people say about Tab Revolver",
      items: [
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
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          question: "Do I need an extension to rotate tabs automatically, or can Chrome and Edge do it natively?",
          answer:
            "Neither Google Chrome nor Microsoft Edge has a built-in native setting to auto-rotate tabs. You need a lightweight tab rotator extension like Tab Revolver to cycle through tabs automatically.",
        },
        {
          question: "How do I install and use Tab Revolver on Microsoft Edge?",
          answer:
            "Open the Tab Revolver listing on the Chrome Web Store in Microsoft Edge and click Get / Add Extension (Edge supports Chrome add-ons natively). Then open your tabs, pick an interval, and click Start Rotation.",
        },
        {
          question: "Can I save multiple rotation configs or playlists?",
          answer:
            "Yes. You can save multiple tab configurations as separate playlists (for example, DevOps Alerts vs. Sales KPIs), each with its own URLs and custom per-tab second intervals.",
        },
        {
          question: "Does it work in fullscreen mode on office monitors and local files?",
          answer:
            "Yes. Start your rotation in Tab Revolver and press F11 in Chrome or Edge to enter fullscreen mode—ideal for wallboard TVs, kiosks, and local HTML dashboards.",
        },
        {
          question: "Can I set different intervals for each individual tab?",
          answer:
            "Yes. Unlike older tab rotator extensions that force a single global timer, Tab Revolver lets you customize the duration per tab—for example, 2 minutes on complex analytics and 15 seconds on uptime status.",
        },
        {
          question: "Can it auto-scroll long pages or auto-refresh stale dashboards?",
          answer:
            "Yes. You can enable smooth auto-scrolling for tall reports and optional auto-reload before a tab becomes active so live metrics and session tokens never go stale.",
        },
      ],
    },
    finalCta: {
      badge: "Free on Chrome Web Store",
      title: "Ready to put your tabs on autopilot?",
      subtitle:
        "Join 9,000+ professionals using Tab Revolver to monitor dashboards, rotate analytics, and power office TVs.",
      button: "Install Tab Revolver Free",
    },
    footer: {
      storeLink: "Chrome Web Store",
    },
    demo: {
      activeTabLabel: (index, total) => `Active Tab ${index} of ${total}`,
      rotatingEvery: (sec) => `Rotating automatically every ${sec} seconds — click any tab above to preview.`,
      paused: "Paused",
      streamTitle: "Live Telemetry Stream",
      streamSubtitle: "Last 12 intervals",
    },
  },

  ja: {
    lang: "ja",
    seo: {
      title: "Tab Revolver（リボルバータブ）– Chrome・Edge対応 タブ自動回転拡張機能",
      description:
        "Chrome・Microsoft Edge対応のタブ自動回転（リボルバータブ）拡張機能「Tab Revolver」を無料インストール。タブごとの秒数設定、自動リロード、全画面モニターや社内TVでのダッシュボード巡回に最適。",
      keywords: [
        "リボルバータブ",
        "リボルバー 拡張機能",
        "tab revolver インストール",
        "tab revolver アドイン",
        "タブ 自動切り替え edge",
        "タブ 自動回転 chrome",
        "revolver tab rotator 使い方",
        "リボルバー 拡張機能 edge",
      ],
    },
    nav: {
      features: "機能",
      howItWorks: "使い方",
      useCases: "活用例",
      faq: "よくある質問",
      blog: "ブログ",
      cta: "無料インストール",
    },
    hero: {
      badge: "Chrome & Microsoft Edge 拡張機能・Manifest V3対応",
      h1: "ブラウザのタブを自動で巡回・回転。",
      subtitle:
        "Google Chrome と Microsoft Edge に対応した軽量なリボルバータブ拡張機能。開いているタブや保存したプレイリストを指定した秒数で自動切り替えし、社内TVや監視モニターをハンズフリーで運用できます。",
      primaryCta: "Chrome / Edge に無料インストール",
      secondaryCta: "使い方を見る",
      ratingText: "Chrome ウェブストア評価",
      usersText: "アクティブユーザー",
      browsersText: "Chrome・Edge・Brave 対応",
    },
    comparison: {
      eyebrow: "Tab Revolver が選ばれる理由",
      title: "手動でのタブ切り替えをゼロに",
      subtitle:
        "Chrome や Edge には標準でタブの自動回転機能がありません。Tab Revolver をインストールすれば、監視画面やダッシュボードを自動で巡回できます。",
      manualTitle: "手動でのタブ切り替え",
      manualDesc:
        "何度もタブをクリックする作業は集中力を奪い、共有モニターや無人TVでは運用できません。",
      manualBullets: [
        "ダッシュボード確認のための繰り返しのクリック",
        "セッション切れや古いデータのまま放置",
        "社内TV・デジタルサイネージの無人運用が不可能",
      ],
      autoTitle: "Tab Revolver の自動回転",
      autoDesc:
        "タブごとに表示秒数を一度設定するだけで、分析画面やサーバー監視を全画面で自動巡回します。",
      autoBullets: [
        "タブごとに個別の回転間隔（秒）を設定可能",
        "切り替え時の自動リロードで常に最新データを表示",
        "縦長ページの自動スクロール＆起動時自動スタート",
      ],
    },
    features: {
      eyebrow: "主な機能",
      title: "タブ自動回転に必要なすべてを搭載",
      subtitle:
        "最新の Manifest V3 API を採用し、超軽量・省メモリで安定したタブローテーションを実現します。",
      items: [
        {
          id: "custom-speeds",
          title: "タブごとのカスタム秒数設定",
          description:
            "詳細な分析画面は120秒、死活監視画面は15秒など、タブごとに異なる表示時間を柔軟に設定できます。",
          iconName: "timer",
        },
        {
          id: "remote-tvs",
          title: "社内TV・全画面モニター対応",
          description:
            "F11の全画面表示と組み合わせて、オフィスの大型TVや受付モニターをそのままダッシュボード表示端末にできます。",
          iconName: "tv",
        },
        {
          id: "playlists",
          title: "複数設定をプレイリスト保存",
          description:
            "「日次KPI」「サーバー監視」「受付サイネージ」など複数の設定をプレイリストとして保存し、ワンクリックで切り替え可能。",
          iconName: "layers",
        },
        {
          id: "auto-reload",
          title: "自動リロード（最新化）",
          description:
            "タブが表示されるタイミングで自動更新を実行。セッション維持やリアルタイムグラフの最新表示に最適です。",
          iconName: "refresh",
        },
        {
          id: "auto-scroll",
          title: "スムーズな自動スクロール",
          description:
            "縦に長いレポートや壁掛けダッシュボードを上から下まで自動でスクロールしてから次のタブへ移動します。",
          iconName: "scroll",
        },
        {
          id: "auto-start",
          title: "ブラウザ起動時の自動開始",
          description:
            "Chrome や Edge を起動した瞬間にタブの自動回転を再開。キオスク端末や監視用PCに最適です。",
          iconName: "zap",
        },
      ],
    },
    screenshots: {
      eyebrow: "拡張機能の画面",
      title: "シンプルで迷わない操作性",
      subtitle:
        "ツールバーのポップアップ、タブごとの秒数設定、プレイリスト管理、デバイス間同期を確認できます。",
      badge: "Chrome ウェブストア",
      tabs: [
        {
          id: "auto-rotate",
          label: "ポップアップ操作",
          title: "ワンクリックでタブ自動回転を開始",
          description:
            "固定間隔（5秒・10秒・30秒）またはカスタム間隔をツールバーからすぐに切り替えられます。",
          src: "/screenshots/screen-3.png",
          alt: "Tab Revolver のポップアップ画面（固定間隔とカスタム間隔の切り替え）",
        },
        {
          id: "custom-intervals",
          label: "カスタム間隔設定",
          title: "タブごとに表示秒数を細かく指定",
          description:
            "URLごとに秒数を設定し、個別のタブの有効・無効もワンクリックで切り替え可能です。",
          src: "/screenshots/screen-4.png",
          alt: "Tab Revolver のタブ別カスタム秒数設定画面",
        },
        {
          id: "playlists",
          label: "プレイリスト",
          title: "よく使うタブ構成をプレイリスト保存",
          description:
            "用途別にタブのセットを保存して、いつでも呼び出して自動巡回できます。",
          src: "/screenshots/screen-1.png",
          alt: "Tab Revolver の保存済みプレイリスト一覧画面",
        },
        {
          id: "sync",
          label: "デバイス同期",
          title: "複数デバイス間で設定を同期",
          description:
            "ログインすることで、作業PCと監視用PC・社内TVの間でプレイリストを同期できます。",
          src: "/screenshots/screen-2.png",
          alt: "Tab Revolver のデバイス間同期メニュー",
        },
      ],
    },
    howItWorks: {
      eyebrow: "60秒でセットアップ",
      title: "Tab Revolver のインストールと使い方",
      steps: [
        {
          step: "1",
          title: "拡張機能をインストール",
          desc: "Chrome ウェブストアから「Chrome に追加」をクリック。Microsoft Edge でもそのままアドインとして追加できます。",
        },
        {
          step: "2",
          title: "タブと秒数を設定",
          desc: "巡回したいダッシュボードやWebページを開き、切り替え間隔（秒）を指定します。",
        },
        {
          step: "3",
          title: "自動回転をスタート",
          desc: "「Start Rotation」をクリックするだけ。F11で全画面表示にすれば社内モニター用スライドショーの完成です。",
        },
      ],
    },
    video: {
      eyebrow: "デモ動画",
      title: "Tab Revolver の動作を見る",
      subtitle:
        "回転間隔の設定からタブの自動切り替えまでの流れを動画で確認できます。",
      playLabel: "Tab Revolver デモ動画を再生",
    },
    useCases: {
      eyebrow: "活用シーン",
      title: "開発・運用・オフィスサイネージで活躍",
      items: [
        {
          emoji: "📊",
          title: "経営・ビジネスKPIダッシュボード",
          description:
            "売上、Googleアナリティクス、営業パイプライン、サポート状況を1台のモニターで自動巡回表示。",
        },
        {
          emoji: "🖥️",
          title: "DevOps・SRE・サーバー監視",
          description:
            "Grafana、Datadog、AWS CloudWatch、死活監視画面を手動クリックなしで常時ローテーション。",
        },
        {
          emoji: "🏢",
          title: "社内デジタルサイネージ・壁掛けTV",
          description:
            "オフィスのスマートTVや受付モニターで、社内お知らせやスケジュールを自動表示。",
        },
        {
          emoji: "📈",
          title: "マーケティング・広告運用チェック",
          description:
            "Google広告、Meta広告、Search Console の順位やコンバージョン画面を自動で巡回。",
        },
      ],
    },
    testimonials: {
      eyebrow: "9,000人以上が利用中",
      title: "ユーザーのレビュー",
      items: [
        {
          quote:
            "複数のタブを何度もクリックせずに監視できて非常に便利です。設定もシンプルで、ダッシュボードや長時間表示のページで安定して動作します。",
          author: "Snehal Raju Dongre",
          initial: "S",
          source: "Chrome ウェブストア レビュー",
        },
        {
          quote:
            "開発チームの55インチモニター2台で Grafana や Sentry を自動巡回させています。一度設定すれば放置で動く信頼性が魅力です。",
          author: "Marcus Chen",
          initial: "M",
          source: "Chrome ウェブストア レビュー",
        },
        {
          quote:
            "分析タブは45秒、監視タブは15秒のように個別に秒数を変えられるのが最高です。動作も軽くメモリを圧迫しません。",
          author: "Elena Rostova",
          initial: "E",
          source: "Chrome ウェブストア レビュー",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "よくある質問",
      items: [
        {
          question: "Chrome や Edge の標準機能だけでタブの自動回転はできますか？",
          answer:
            "いいえ、Chrome や Microsoft Edge にはタブを自動で切り替える標準機能はありません。Tab Revolver のようなタブ自動回転拡張機能（アドイン）をインストールする必要があります。",
        },
        {
          question: "Microsoft Edge へのインストール方法は？",
          answer:
            "Microsoft Edge で Chrome ウェブストアの Tab Revolver ページを開き、「取得」または「拡張機能を追加」をクリックするだけでそのまま動作します。",
        },
        {
          question: "タブごとに異なる秒数を設定したり、複数の設定を保存できますか？",
          answer:
            "はい。タブごとに異なる秒数を設定でき、用途別に複数のプレイリスト（設定）を保存して切り替えることができます。",
        },
        {
          question: "全画面表示（F11）やローカルHTMLファイルでも動作しますか？",
          answer:
            "はい。回転を開始した状態で F11 キーを押せば全画面スライドショーとして動作します。ローカルファイルのタブも巡回可能です。",
        },
      ],
    },
    finalCta: {
      badge: "Chrome ウェブストアで無料公開中",
      title: "タブの巡回を自動化しませんか？",
      subtitle:
        "9,000人以上のユーザーが Tab Revolver でダッシュボード監視や社内TV運用を効率化しています。",
      button: "Tab Revolver を無料インストール",
    },
    footer: {
      storeLink: "Chrome ウェブストア",
    },
    demo: {
      activeTabLabel: (index, total) => `表示中のタブ ${index} / ${total}`,
      rotatingEvery: (sec) => `${sec}秒ごとに自動切り替え中 — 上のタブをクリックしてプレビューできます。`,
      paused: "一時停止",
      streamTitle: "ライブテレメトリ",
      streamSubtitle: "直近12区間",
    },
  },

  es: {
    lang: "es",
    seo: {
      title: "Tab Revolver – Rotar Pestañas Automáticamente en Chrome y Edge",
      description:
        "Instala la extensión Tab Revolver para Google Chrome y Microsoft Edge. Rota pestañas automáticamente con intervalos personalizados, recarga paneles y muestra pantallas en modo pantalla completa.",
      keywords: [
        "tab revolver",
        "rotar pestañas chrome",
        "rotar pestañas edge",
        "tab turner para edge",
        "extension rotar pestañas",
        "cambiar pestañas automaticamente",
      ],
    },
    nav: {
      features: "Funciones",
      howItWorks: "Cómo funciona",
      useCases: "Casos de uso",
      faq: "Preguntas",
      blog: "Blog",
      cta: "Añadir a Chrome y Edge",
    },
    hero: {
      badge: "Extensión para Chrome y Microsoft Edge • Manifest V3",
      h1: "Rota pestañas y paneles en piloto automático.",
      subtitle:
        "La extensión ligera para rotar pestañas automáticamente en Chrome y Microsoft Edge. Configura intervalos por pestaña, recarga paneles desactualizados y convierte cualquier monitor o TV en una presentación continua.",
      primaryCta: "Instalar Gratis en Chrome y Edge",
      secondaryCta: "Cómo funciona",
      ratingText: "en Chrome Web Store",
      usersText: "usuarios activos",
      browsersText: "Compatible con Chrome, Edge y Brave",
    },
    comparison: {
      eyebrow: "Por qué Tab Revolver",
      title: "Deja de hacer clic entre pestañas todo el día",
      subtitle:
        "Los navegadores no rotan pestañas de forma nativa. Cambia automáticamente entre tus paneles de control sin perder concentración.",
      manualTitle: "Cambio manual de pestañas",
      manualDesc:
        "Hacer clic constantemente rompe tu concentración y no funciona en televisores o monitores compartidos.",
      manualBullets: [
        "Clics repetitivos para revisar métricas",
        "Paneles con sesiones expiradas o datos antiguos",
        "Imposible de usar en pantallas de oficina sin teclado",
      ],
      autoTitle: "Automatización con Tab Revolver",
      autoDesc:
        "Configura la duración de cada pestaña una sola vez y deja que tu navegador rote en pantalla completa.",
      autoBullets: [
        "Duración personalizada por cada pestaña",
        "Recarga automática al rotar para datos siempre frescos",
        "Desplazamiento automático e inicio al arrancar",
      ],
    },
    features: {
      eyebrow: "Funciones",
      title: "Todo lo que necesitas para rotar pestañas sin manos",
      subtitle:
        "Construida con Manifest V3 para consumir mínima memoria y ofrecer control total sobre cada pestaña.",
      items: [
        {
          id: "custom-speeds",
          title: "Velocidad personalizada por pestaña",
          description:
            "Asigna 2 minutos a reportes complejos y 15 segundos a alertas de estado sin depender de un único temporizador fijo.",
          iconName: "timer",
        },
        {
          id: "remote-tvs",
          title: "Televisores y monitores en pantalla completa",
          description:
            "Pulsa F11 para pantalla completa y convierte cualquier Smart TV o monitor de oficina en un panel de control continuo.",
          iconName: "tv",
        },
        {
          id: "playlists",
          title: "Múltiples listas de reproducción",
          description:
            "Guarda distintas configuraciones de pestañas para Analítica, DevOps o Recepción y cámbialas con un clic.",
          iconName: "layers",
        },
        {
          id: "auto-reload",
          title: "Recarga automática",
          description:
            "Mantén tus cookies activas y gráficos al día recargando cada pestaña justo antes de mostrarla.",
          iconName: "refresh",
        },
        {
          id: "auto-scroll",
          title: "Auto-scroll fluido",
          description:
            "Desplaza automáticamente reportes largos de arriba hacia abajo antes de pasar a la siguiente pestaña.",
          iconName: "scroll",
        },
        {
          id: "auto-start",
          title: "Inicio automático al abrir",
          description:
            "Reanuda la rotación automáticamente al iniciar Chrome o Edge, ideal para kioscos y pantallas desatendidas.",
          iconName: "zap",
        },
      ],
    },
    screenshots: {
      eyebrow: "Dentro de la extensión",
      title: "Diseñada para ser rápida y clara",
      subtitle:
        "Explora el menú de la extensión, el editor de intervalos por pestaña, las listas guardadas y la sincronización.",
      badge: "Chrome Web Store",
      tabs: [
        {
          id: "auto-rotate",
          label: "Menú de extensión",
          title: "Rota pestañas con un solo clic",
          description:
            "Alterna entre intervalos fijos (5s, 10s, 30s) o personalizados directamente desde la barra de Chrome o Edge.",
          src: "/screenshots/screen-3.png",
          alt: "Menú emergente de Tab Revolver con intervalos fijos y personalizados",
        },
        {
          id: "custom-intervals",
          label: "Intervalos por pestaña",
          title: "Configura segundos exactos por URL",
          description:
            "Define la duración individual de cada pestaña en tu lista y actívalas o desactívalas cuando quieras.",
          src: "/screenshots/screen-4.png",
          alt: "Editor de intervalos personalizados por pestaña en Tab Revolver",
        },
        {
          id: "playlists",
          label: "Listas guardadas",
          title: "Guarda tus pestañas como listas",
          description:
            "Organiza conjuntos de paneles por equipo o proyecto y ejecútalos al instante.",
          src: "/screenshots/screen-1.png",
          alt: "Cuadrícula de listas de reproducción guardadas en Tab Revolver",
        },
        {
          id: "sync",
          label: "Sincronización",
          title: "Sincroniza entre dispositivos",
          description:
            "Inicia sesión para compartir tus listas entre tu ordenador, portátil y pantallas de oficina.",
          src: "/screenshots/screen-2.png",
          alt: "Sincronización de listas entre dispositivos en Tab Revolver",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Listo en menos de 60 segundos",
      title: "Cómo rotar pestañas en Chrome y Edge",
      steps: [
        {
          step: "1",
          title: "Instala en un clic",
          desc: "Añade Tab Revolver desde Chrome Web Store. Microsoft Edge es totalmente compatible de forma nativa.",
        },
        {
          step: "2",
          title: "Elige pestañas e intervalos",
          desc: "Abre tus paneles y define cuántos segundos debe mostrarse cada pestaña.",
        },
        {
          step: "3",
          title: "Rota en piloto automático",
          desc: "Pulsa Iniciar Rotación (y F11 para pantalla completa) para mostrar tus métricas sin intervención.",
        },
      ],
    },
    video: {
      eyebrow: "Video de demostración",
      title: "Mira Tab Revolver en acción",
      subtitle:
        "Descubre cómo configurar intervalos y rotar pestañas automáticamente en Chrome y Edge.",
      playLabel: "Reproducir video de Tab Revolver",
    },
    useCases: {
      eyebrow: "Flujos diarios",
      title: "Ideal para equipos, operaciones y TVs",
      items: [
        {
          emoji: "📊",
          title: "Paneles KPI ejecutivos",
          description:
            "Alterna entre ingresos en Stripe, Google Analytics 4, CRM y colas de soporte en un solo monitor.",
        },
        {
          emoji: "🖥️",
          title: "Monitoreo DevOps y SRE",
          description:
            "Rota Grafana, alertas de Datadog, AWS CloudWatch y páginas de estado sin hacer clic.",
        },
        {
          emoji: "🏢",
          title: "Cartelería digital y TVs de oficina",
          description:
            "Convierte cualquier Smart TV en un tablero informativo con avisos, bienvenidas y horarios.",
        },
        {
          emoji: "📈",
          title: "Campañas de marketing y PPC",
          description:
            "Supervisa continuamente Google Ads, Meta Ads, Search Console y conversiones en vivo.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Más de 9.000 usuarios",
      title: "Lo que dicen sobre Tab Revolver",
      items: [
        {
          quote:
            "Muy útil para monitorear varias pestañas sin tener que hacer clic todo el tiempo. Fácil de configurar y funciona perfecto en paneles continuos.",
          author: "Snehal Raju Dongre",
          initial: "S",
          source: "Usuario verificado • Chrome Web Store",
        },
        {
          quote:
            "Lo usamos en dos pantallas de 55 pulgadas en ingeniería rotando Grafana y Sentry. Fiabilidad total.",
          author: "Marcus Chen",
          initial: "M",
          source: "Usuario verificado • Chrome Web Store",
        },
        {
          quote:
            "Poder dar 45 segundos a analítica y 15 segundos al monitor de disponibilidad marca la diferencia. Ligero y sin consumo excesivo de RAM.",
          author: "Elena Rostova",
          initial: "E",
          source: "Usuario verificado • Chrome Web Store",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Dudas habituales",
      items: [
        {
          question: "¿Chrome o Edge pueden rotar pestañas sin extensiones?",
          answer:
            "No, ni Google Chrome ni Microsoft Edge incluyen una función nativa para rotar pestañas automáticamente. Necesitas una extensión como Tab Revolver.",
        },
        {
          question: "¿Cómo instalo Tab Revolver en Microsoft Edge?",
          answer:
            "Abre el enlace de Chrome Web Store desde Microsoft Edge y haz clic en Obtener / Añadir extensión. Edge admite extensiones de Chrome de forma nativa.",
        },
        {
          question: "¿Puedo guardar varias configuraciones o listas diferentes?",
          answer:
            "Sí. Puedes crear múltiples listas de reproducción con diferentes URLs y tiempos por pestaña.",
        },
        {
          question: "¿Funciona en pantalla completa (F11) y con archivos locales?",
          answer:
            "Sí. Activa la rotación y pulsa F11 para mostrar tus pestañas o archivos locales en pantalla completa.",
        },
      ],
    },
    finalCta: {
      badge: "Gratis en Chrome Web Store",
      title: "¿Listo para automatizar tus pestañas?",
      subtitle:
        "Únete a más de 9.000 profesionales que usan Tab Revolver para monitorear paneles y pantallas.",
      button: "Instalar Tab Revolver Gratis",
    },
    footer: {
      storeLink: "Chrome Web Store",
    },
    demo: {
      activeTabLabel: (index, total) => `Pestaña activa ${index} de ${total}`,
      rotatingEvery: (sec) => `Rotando automáticamente cada ${sec} segundos — haz clic en cualquier pestaña para probar.`,
      paused: "Pausado",
      streamTitle: "Flujo en vivo",
      streamSubtitle: "Últimos 12 intervalos",
    },
  },

  pt: {
    lang: "pt",
    seo: {
      title: "Tab Revolver – Alternar e Rotacionar Abas Automaticamente no Chrome e Edge",
      description:
        "Baixe a extensão Tab Revolver para Google Chrome e Microsoft Edge. Alterne abas automaticamente com intervalos personalizados, recarregamento automático e tela cheia para TVs e monitores.",
      keywords: [
        "baixar extensão tab revolver",
        "baixar revolver tab",
        "alternar abas automaticamente chrome",
        "rotacionar abas edge",
        "tab revolver chrome",
        "tab revolver edge",
      ],
    },
    nav: {
      features: "Recursos",
      howItWorks: "Como funciona",
      useCases: "Casos de uso",
      faq: "FAQ",
      blog: "Blog",
      cta: "Baixar Grátis",
    },
    hero: {
      badge: "Extensão para Chrome e Microsoft Edge • Manifest V3",
      h1: "Alterne abas e painéis no piloto automático.",
      subtitle:
        "A extensão leve para rotacionar abas automaticamente no Chrome e no Microsoft Edge. Defina intervalos por aba, recarregue painéis desatualizados e transforme qualquer monitor ou TV em uma apresentação contínua.",
      primaryCta: "Baixar Grátis para Chrome e Edge",
      secondaryCta: "Ver como funciona",
      ratingText: "na Chrome Web Store",
      usersText: "usuários ativos",
      browsersText: "Funciona no Chrome, Edge e Brave",
    },
    comparison: {
      eyebrow: "Por que escolher o Tab Revolver",
      title: "Pare de clicar entre abas o dia inteiro",
      subtitle:
        "Os navegadores não alternam abas nativamente. Automatize a troca de telas para monitorar métricas sem interromper seu foco.",
      manualTitle: "Troca manual de abas",
      manualDesc:
        "Clicar manualmente o dia todo quebra sua concentração e não funciona em TVs ou monitores compartilhados.",
      manualBullets: [
        "Cliques repetitivos para checar métricas",
        "Painéis desatualizados com sessão expirada",
        "Impossível operar em TVs sem teclado ou mouse",
      ],
      autoTitle: "Automação com Tab Revolver",
      autoDesc:
        "Configure o tempo de cada aba uma vez e deixe o navegador alternar suas telas em segundo plano ou tela cheia.",
      autoBullets: [
        "Duração personalizada para cada aba",
        "Recarregamento automático para dados sempre atuais",
        "Rolagem automática e início ao abrir o navegador",
      ],
    },
    features: {
      eyebrow: "Recursos",
      title: "Tudo o que você precisa para alternar abas sem esforço",
      subtitle:
        "Desenvolvido em Manifest V3 para baixo consumo de memória e controle total de cada aba.",
      items: [
        {
          id: "custom-speeds",
          title: "Velocidade personalizada por aba",
          description:
            "Dê 2 minutos para relatórios detalhados e 15 segundos para alertas de uptime, sem ficar preso a um único tempo fixo.",
          iconName: "timer",
        },
        {
          id: "remote-tvs",
          title: "TVs corporativas e tela cheia",
          description:
            "Pressione F11 para tela cheia e transforme qualquer Smart TV ou monitor em um painel de indicadores contínuo.",
          iconName: "tv",
        },
        {
          id: "playlists",
          title: "Múltiplas configurações e playlists",
          description:
            "Salve listas de abas separadas para Analytics, DevOps ou Recepção e alterne entre elas com um clique.",
          iconName: "layers",
        },
        {
          id: "auto-reload",
          title: "Recarregamento automático",
          description:
            "Mantenha cookies e gráficos atualizados recarregando cada aba automaticamente antes de exibi-la.",
          iconName: "refresh",
        },
        {
          id: "auto-scroll",
          title: "Rolagem automática suave",
          description:
            "Role páginas longas e relatórios do topo ao fim automaticamente antes de passar para a próxima aba.",
          iconName: "scroll",
        },
        {
          id: "auto-start",
          title: "Iniciar ao abrir o navegador",
          description:
            "Retome a rotação das suas playlists assim que o Chrome ou Edge abrir—ideal para quiosques e TVs.",
          iconName: "zap",
        },
      ],
    },
    screenshots: {
      eyebrow: "Por dentro da extensão",
      title: "Feita para velocidade e clareza",
      subtitle:
        "Veja o popup da extensão, o editor de intervalos por aba, as playlists salvas e a sincronização.",
      badge: "Chrome Web Store",
      tabs: [
        {
          id: "auto-rotate",
          label: "Popup da extensão",
          title: "Alterne abas com um clique",
          description:
            "Escolha intervalos fixos (5s, 10s, 30s) ou personalizados diretamente pela barra do Chrome ou Edge.",
          src: "/screenshots/screen-3.png",
          alt: "Popup da extensão Tab Revolver mostrando intervalos fixos e personalizados",
        },
        {
          id: "custom-intervals",
          label: "Intervalos por aba",
          title: "Defina segundos exatos por URL",
          description:
            "Configure a duração individual de cada aba na sua playlist e ative ou desative itens quando quiser.",
          src: "/screenshots/screen-4.png",
          alt: "Editor de intervalos personalizados por aba no Tab Revolver",
        },
        {
          id: "playlists",
          label: "Playlists salvas",
          title: "Salve suas abas como playlists",
          description:
            "Organize conjuntos de painéis por equipe ou projeto e inicie com um clique.",
          src: "/screenshots/screen-1.png",
          alt: "Grade de playlists salvas no Tab Revolver",
        },
        {
          id: "sync",
          label: "Sincronização",
          title: "Sincronize entre dispositivos",
          description:
            "Faça login para sincronizar suas playlists entre computador, notebook e TVs do escritório.",
          src: "/screenshots/screen-2.png",
          alt: "Sincronização de playlists entre dispositivos no Tab Revolver",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Pronto em 60 segundos",
      title: "Como baixar e usar no Chrome e Edge",
      steps: [
        {
          step: "1",
          title: "Baixe em um clique",
          desc: "Instale o Tab Revolver pela Chrome Web Store. O Microsoft Edge oferece suporte nativo.",
        },
        {
          step: "2",
          title: "Escolha abas e tempos",
          desc: "Abra seus painéis e defina quantos segundos cada aba deve permanecer visível.",
        },
        {
          step: "3",
          title: "Alterne no piloto automático",
          desc: "Clique em Iniciar Rotação (e F11 para tela cheia) para exibir seus indicadores continuamente.",
        },
      ],
    },
    video: {
      eyebrow: "Vídeo de demonstração",
      title: "Veja o Tab Revolver em ação",
      subtitle:
        "Confira como definir intervalos e alternar abas automaticamente no Chrome e Edge.",
      playLabel: "Reproduzir vídeo do Tab Revolver",
    },
    useCases: {
      eyebrow: "Fluxos diários",
      title: "Feito para equipes, operações e TVs",
      items: [
        {
          emoji: "📊",
          title: "Painéis de KPIs executivos",
          description:
            "Alterne entre receita no Stripe, Google Analytics 4, CRM e filas de atendimento em um único monitor.",
        },
        {
          emoji: "🖥️",
          title: "Monitoramento DevOps e SRE",
          description:
            "Rotacione Grafana, alertas do Datadog, AWS CloudWatch e status pages sem clicar manualmente.",
        },
        {
          emoji: "🏢",
          title: "Sinalização digital e TVs de escritório",
          description:
            "Transforme qualquer Smart TV em um mural digital com avisos internos, boas-vindas e agendas.",
        },
        {
          emoji: "📈",
          title: "Campanhas de Marketing e Tráfego",
          description:
            "Acompanhe continuamente Google Ads, Meta Ads, Search Console e conversões em tempo real.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Mais de 9.000 usuários",
      title: "O que dizem sobre o Tab Revolver",
      items: [
        {
          quote:
            "Muito útil para monitorar várias abas sem precisar clicar o tempo todo. Simples de configurar e funciona perfeitamente em painéis contínuos.",
          author: "Snehal Raju Dongre",
          initial: "S",
          source: "Usuário verificado • Chrome Web Store",
        },
        {
          quote:
            "Rodamos em duas TVs de 55 polegadas na engenharia alternando Grafana e Sentry. Confiabilidade total.",
          author: "Marcus Chen",
          initial: "M",
          source: "Usuário verificado • Chrome Web Store",
        },
        {
          quote:
            "Poder dar 45 segundos para analytics e 15 segundos para o monitor de uptime faz toda a diferença. Interface limpa e leve.",
          author: "Elena Rostova",
          initial: "E",
          source: "Usuário verificado • Chrome Web Store",
        },
      ],
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "Dúvidas comuns",
      items: [
        {
          question: "O Chrome ou Edge alternam abas automaticamente sem extensão?",
          answer:
            "Não, nem o Google Chrome nem o Microsoft Edge possuem esse recurso nativo. É necessário instalar uma extensão como o Tab Revolver.",
        },
        {
          question: "Como baixar e instalar o Tab Revolver no Microsoft Edge?",
          answer:
            "Acesse a página do Tab Revolver na Chrome Web Store pelo Microsoft Edge e clique em Obter / Adicionar extensão.",
        },
        {
          question: "Posso salvar várias configurações diferentes?",
          answer:
            "Sim. Você pode salvar múltiplas playlists com URLs e intervalos por aba distintos.",
        },
        {
          question: "Funciona em tela cheia (F11) e com arquivos locais?",
          answer:
            "Sim. Inicie a rotação e pressione F11 para exibir suas abas ou painéis locais em tela cheia.",
        },
      ],
    },
    finalCta: {
      badge: "Grátis na Chrome Web Store",
      title: "Pronto para automatizar suas abas?",
      subtitle:
        "Junte-se a mais de 9.000 profissionais que usam o Tab Revolver para monitorar painéis e TVs corporativas.",
      button: "Baixar Tab Revolver Grátis",
    },
    footer: {
      storeLink: "Chrome Web Store",
    },
    demo: {
      activeTabLabel: (index, total) => `Aba ativa ${index} de ${total}`,
      rotatingEvery: (sec) => `Alternando automaticamente a cada ${sec} segundos — clique em qualquer aba acima para testar.`,
      paused: "Pausado",
      streamTitle: "Telemetria ao vivo",
      streamSubtitle: "Últimos 12 intervalos",
    },
  },
};

export function getLocaleMetadata(locale: Locale): Metadata {
  const dict = DICTIONARIES[locale];
  const path = LOCALE_LABELS[locale].path;

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: path,
      languages: {
        en: SITE_URL,
        ja: `${SITE_URL}/ja`,
        es: `${SITE_URL}/es`,
        pt: `${SITE_URL}/pt`,
        "x-default": SITE_URL,
      },
    },
    openGraph: {
      title: dict.seo.title,
      description: dict.seo.description,
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: "Tab Revolver",
      locale: LOCALE_LABELS[locale].ogLocale,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Tab Revolver – Auto Rotate Tabs in Chrome & Edge",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.title,
      description: dict.seo.description,
      images: ["/opengraph-image"],
    },
  };
}
