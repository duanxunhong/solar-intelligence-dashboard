import {
  AlertTriangle,
  BatteryCharging,
  BarChart3,
  Bell,
  DollarSign,
  FileText,
  Globe2,
  Lightbulb,
  Megaphone,
  Newspaper,
  PlugZap,
  Settings,
  ShieldCheck,
  TrendingUp,
  Video,
  Zap,
} from "lucide-react";

export type NewsCategory =
  | "Solar Energy"
  | "Energy Storage"
  | "Electricity Prices"
  | "Blackouts"
  | "Government Incentives";

export const navigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "News Center", href: "/news", icon: Newspaper },
  { name: "TikTok Opportunities", href: "/tiktok", icon: Video },
  { name: "Competitor Monitor", href: "/competitors", icon: ShieldCheck },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const dashboardStats = [
  {
    label: "Opportunities found",
    value: "42",
    change: "+18%",
    icon: Lightbulb,
    tone: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
  },
  {
    label: "Markets monitored",
    value: "31",
    change: "+6",
    icon: Globe2,
    tone: "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
  },
  {
    label: "High intent signals",
    value: "16",
    change: "+9%",
    icon: TrendingUp,
    tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
  },
  {
    label: "Competitor moves",
    value: "12",
    change: "+4",
    icon: Bell,
    tone: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300",
  },
];

export const topOpportunities = [
  {
    title: "South Africa backup power buyers are shifting from generators to hybrid solar kits",
    market: "South Africa",
    score: 94,
    signal: "Blackout search demand + distributor restocking",
  },
  {
    title: "US homeowners are asking how IRA credit changes affect battery add-ons",
    market: "United States",
    score: 91,
    signal: "Policy uncertainty + tax credit explainers",
  },
  {
    title: "German renters are responding to balcony solar plus compact storage bundles",
    market: "Germany",
    score: 88,
    signal: "Retail content velocity + apartment energy bills",
  },
  {
    title: "Kenyan C&I customers need cold-chain uptime during grid instability",
    market: "Kenya",
    score: 84,
    signal: "Outage alerts + business continuity posts",
  },
];

export const alertGroups = [
  {
    title: "Power Outage Alerts",
    icon: AlertTriangle,
    items: ["South Africa: load-shedding risk remains elevated", "Kenya: regional feeder maintenance windows", "Nigeria: diesel replacement chatter rising"],
  },
  {
    title: "Electricity Price Increases",
    icon: DollarSign,
    items: ["California TOU bills up for evening peaks", "UK business users seeing demand-charge pressure", "Philippines consumers discussing summer bill spikes"],
  },
  {
    title: "Solar Subsidy Updates",
    icon: FileText,
    items: ["US buyers need clearer tax credit timelines", "Italy residential incentive explainers trending", "India rooftop subsidy content is highly shareable"],
  },
  {
    title: "Battery Storage News",
    icon: BatteryCharging,
    items: ["Residential LFP batteries remain the dominant safety story", "C&I liquid cooling systems are gaining attention", "VPP-ready home batteries are becoming a sales angle"],
  },
];

export const countryRanking = [
  { country: "South Africa", score: 96, reason: "Outages, high electricity prices, mature solar awareness" },
  { country: "United States", score: 92, reason: "Policy changes, large residential battery audience" },
  { country: "Germany", score: 89, reason: "Balcony solar adoption and dynamic power tariffs" },
  { country: "Kenya", score: 85, reason: "C&I uptime needs and strong mobile commerce reach" },
  { country: "Australia", score: 81, reason: "Battery rebate interest and rooftop saturation" },
  { country: "Nigeria", score: 78, reason: "Diesel displacement and weak-grid demand" },
];

export const newsCategories: NewsCategory[] = [
  "Solar Energy",
  "Energy Storage",
  "Electricity Prices",
  "Blackouts",
  "Government Incentives",
];

export const articles = [
  {
    title: "Residential storage brands push AI energy management as the next sales hook",
    source: "Solar Intelligence Wire",
    date: "2026-06-04",
    category: "Energy Storage" as NewsCategory,
    summary:
      "Battery suppliers are reframing home storage from backup hardware into automated bill optimization. The strongest content angle is showing how a household battery reacts to peak tariffs, outage risk, and solar surplus without user intervention.",
    score: 95,
  },
  {
    title: "African solar distributors report stronger demand for hybrid inverter bundles",
    source: "Africa Renewables Brief",
    date: "2026-06-04",
    category: "Solar Energy" as NewsCategory,
    summary:
      "Weak-grid markets are moving from standalone panels to complete kits with inverter, battery, mounting, and mobile support. Marketers can win by presenting total system reliability instead of individual component specifications.",
    score: 93,
  },
  {
    title: "Evening peak rates create new battery attachment opportunity for installers",
    source: "Grid Market Daily",
    date: "2026-06-03",
    category: "Electricity Prices" as NewsCategory,
    summary:
      "Utilities are widening the gap between daytime and evening prices. Solar-only proposals look less compelling when exports are discounted, while battery-backed proposals can show clearer savings during peak consumption windows.",
    score: 91,
  },
  {
    title: "Policy uncertainty increases demand for clean subsidy explainers",
    source: "Energy Policy Watch",
    date: "2026-06-03",
    category: "Government Incentives" as NewsCategory,
    summary:
      "Homeowners and small businesses are asking whether existing solar and battery incentives still apply. Brands that publish simple eligibility explainers can capture high-intent buyers before they reach installer quote forms.",
    score: 90,
  },
  {
    title: "Load-shedding content remains a top-performing solar education format",
    source: "Utility Resilience Monitor",
    date: "2026-06-03",
    category: "Blackouts" as NewsCategory,
    summary:
      "Short videos explaining how long a refrigerator, router, or home office can run on a battery are outperforming generic product demos. Practical backup scenarios convert better than broad energy independence claims.",
    score: 88,
  },
  {
    title: "C&I solar buyers ask for payback examples by industry",
    source: "Commercial Solar Desk",
    date: "2026-06-03",
    category: "Solar Energy" as NewsCategory,
    summary:
      "Warehouses, cold-chain operators, schools, and clinics are comparing solar systems by uptime and monthly cash flow. Industry-specific calculators and case-study videos can shorten the sales conversation.",
    score: 85,
  },
  {
    title: "Balcony solar storage gains attention among renters",
    source: "Distributed Energy Europe",
    date: "2026-06-02",
    category: "Energy Storage" as NewsCategory,
    summary:
      "Small plug-in solar and battery systems are becoming a social-media-friendly category because renters can understand the use case quickly. Marketers should focus on safety, installation limits, and realistic savings.",
    score: 82,
  },
  {
    title: "Diesel replacement campaigns resonate in remote business markets",
    source: "Frontier Energy Notes",
    date: "2026-06-02",
    category: "Blackouts" as NewsCategory,
    summary:
      "Remote stores and farms are comparing solar batteries with diesel generators on fuel, noise, maintenance, and theft risk. Visual total-cost comparisons are likely to outperform technical spec sheets.",
    score: 80,
  },
];

export const tiktokIdeas = [
  {
    title: "Your solar panels are wasting money at noon",
    hook: "What if the sunniest hour is the least profitable hour?",
    outline: ["Show solar surplus", "Explain low export prices", "Reveal battery charging", "Close with savings scenario"],
    imagePrompt: "A modern home dashboard showing solar generation, a battery charging, and evening peak prices.",
    videoPrompt: "Fast-paced explainer with split-screen solar output curve and home battery animation.",
    cta: "Comment your country and I will estimate whether storage makes sense.",
  },
  {
    title: "Generator vs home battery during a blackout",
    hook: "One keeps your lights on quietly. One burns fuel every hour.",
    outline: ["Open with outage alert", "Compare noise and fuel", "Show battery runtime", "End with buyer checklist"],
    imagePrompt: "A kitchen with lights on during a neighborhood outage, battery system visible on the wall.",
    videoPrompt: "Before-and-after blackout scene comparing diesel generator and solar battery backup.",
    cta: "Save this before the next power cut.",
  },
  {
    title: "Balcony solar for renters",
    hook: "You do not need a roof to start using solar.",
    outline: ["Show apartment balcony", "Explain plug-in panel", "Add compact storage", "Mention local rules"],
    imagePrompt: "City apartment balcony with compact solar panels and a neat indoor battery unit.",
    videoPrompt: "Vertical product demo moving from balcony panel to phone app energy savings screen.",
    cta: "Ask your landlord these three questions first.",
  },
  {
    title: "The tax credit question buyers keep asking",
    hook: "Before you buy solar, ask this about your battery.",
    outline: ["Show invoice", "Explain incentive uncertainty", "List documents to request", "Push quote review"],
    imagePrompt: "A clean desk with solar quote, tax form, and battery brochure.",
    videoPrompt: "Talking-head policy explainer with animated checklist overlays.",
    cta: "Send this to someone comparing solar quotes.",
  },
  {
    title: "Why shops need solar batteries, not just panels",
    hook: "A cold room outage can cost more than the battery payment.",
    outline: ["Show small business", "Explain downtime loss", "Show hybrid inverter", "Share ROI frame"],
    imagePrompt: "Small grocery store cold room powered by rooftop solar and wall-mounted batteries.",
    videoPrompt: "Mini case study with outage clock, inventory value, and solar battery backup.",
    cta: "Comment your business type for a backup checklist.",
  },
  {
    title: "Three signs your electricity bill is ready for solar storage",
    hook: "If your bill has these lines, a battery may pay faster.",
    outline: ["Show demand charge", "Show peak tariff", "Show low export credit", "Summarize action"],
    imagePrompt: "Electricity bill with highlighted peak tariff and demand charge rows.",
    videoPrompt: "Screen-record style bill breakdown with simple animated highlights.",
    cta: "DM a bill photo to learn what to check.",
  },
  {
    title: "What is a VPP and why battery owners care",
    hook: "Your home battery may be able to earn while sitting on the wall.",
    outline: ["Define VPP", "Show grid stress", "Show battery dispatch", "Explain limits"],
    imagePrompt: "Neighborhood homes connected to a virtual power plant control dashboard.",
    videoPrompt: "Animated network map of home batteries supporting the grid during peak demand.",
    cta: "Follow for plain-English solar business ideas.",
  },
  {
    title: "Solar kit checklist for weak-grid markets",
    hook: "Do not buy panels before you check these five parts.",
    outline: ["Panel", "Hybrid inverter", "Battery", "Protection", "Installer support"],
    imagePrompt: "Flat lay of complete solar kit components labeled for a home installation.",
    videoPrompt: "Hands-on checklist with each component appearing on a workbench.",
    cta: "Save this checklist before requesting a quote.",
  },
  {
    title: "Why AI is entering home energy systems",
    hook: "Your battery can now decide when to charge without you.",
    outline: ["Weather forecast", "Electricity price", "Solar output", "Automatic control"],
    imagePrompt: "Phone app showing AI energy schedule for solar battery charging and discharging.",
    videoPrompt: "App walkthrough with animated decision points for weather and tariffs.",
    cta: "Would you trust AI to manage your power bill?",
  },
  {
    title: "The hidden cost of cheap solar batteries",
    hook: "The cheapest battery can become expensive fast.",
    outline: ["Safety", "Warranty", "Cycle life", "Installer support"],
    imagePrompt: "Two battery options side by side, one premium with warranty icons and one generic.",
    videoPrompt: "Buyer warning video with checklist overlays and real-world service scenarios.",
    cta: "Use this before choosing a battery brand.",
  },
];

export const competitors = [
  {
    name: "EcoFlow",
    focus: "Portable power, home backup, balcony solar",
    latestNews: "Promoting modular backup systems for apartments and villas.",
    productLaunches: ["Delta home backup bundle", "Balcony solar storage kit"],
    campaigns: ["Outage readiness", "Apartment energy independence"],
  },
  {
    name: "Jackery",
    focus: "Portable solar generators and outdoor power",
    latestNews: "Expanding messaging from camping to emergency backup.",
    productLaunches: ["Compact LiFePO4 power stations", "Foldable solar panels"],
    campaigns: ["Weekend power", "Storm preparedness"],
  },
  {
    name: "BLUETTI",
    focus: "Home battery backup and portable storage",
    latestNews: "Positioning whole-home backup as a clean generator alternative.",
    productLaunches: ["Stackable home battery", "High-capacity portable unit"],
    campaigns: ["No fuel backup", "Solar generator comparison"],
  },
  {
    name: "Anker SOLIX",
    focus: "Consumer batteries, balcony solar, smart home energy",
    latestNews: "Using app-controlled savings and design-led product content.",
    productLaunches: ["SOLIX home storage", "Smart balcony system"],
    campaigns: ["Smart savings", "Clean home backup"],
  },
  {
    name: "Tesla Energy",
    focus: "Powerwall, Megapack, virtual power plants",
    latestNews: "Megapack demand strengthens with data center and utility storage.",
    productLaunches: ["Powerwall ecosystem updates", "Megapack deployments"],
    campaigns: ["VPP participation", "Whole-home backup"],
  },
];

export const integrationCards = [
  {
    name: "OpenAI API",
    status: "Planned",
    description: "Generate summaries, scripts, opportunity scores, and prompt packs.",
    icon: Zap,
  },
  {
    name: "News API",
    status: "Planned",
    description: "Pull verified articles by category, region, source, and recency.",
    icon: Newspaper,
  },
  {
    name: "RSS Feeds",
    status: "Planned",
    description: "Monitor niche solar, policy, utility, and competitor feeds.",
    icon: PlugZap,
  },
  {
    name: "Campaign Export",
    status: "Prototype",
    description: "Package daily video ideas for creators, sales teams, and agencies.",
    icon: Megaphone,
  },
];
