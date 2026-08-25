import { db } from "./index";
import {
  plans,
  planSteps,
  productTypes,
  stageGuides,
  stages,
} from "./schema";
import type { Platform, Tool } from "@/lib/types";

/* ---------------------------------- types --------------------------------- */

type ProductSeed = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  priceLow: number;
  priceHigh: number;
  effort: string;
  margin: number;
  platforms: Platform[];
};

type StageSeed = {
  key: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
};

type GuideSeed = {
  headline: string;
  tools: Tool[];
  prompt: string;
  deliverable: string;
  duration: string;
  automation: string;
  kpi: string;
};

/* --------------------------------- stages --------------------------------- */

const STAGES: StageSeed[] = [
  {
    key: "ideate",
    name: "Ideate & Validate",
    tagline: "Find evergreen demand before you build.",
    description:
      "AI compresses weeks of market research into hours. You are hunting quiet niches with loud, recurring demand — topics people will still search for in five years, not five days.",
    icon: "compass",
  },
  {
    key: "create",
    name: "AI Production",
    tagline: "Draft fast, refine with taste.",
    description:
      "Let AI produce the raw material — chapters, layouts, renders, loops — then apply human direction. Speed comes from the model; the quality that earns reviews comes from your edit.",
    icon: "sparkles",
  },
  {
    key: "package",
    name: "Package & Price",
    tagline: "Presentation is the multiplier.",
    description:
      "A $9 file becomes a $39 product with the right mockups, formats, licensing tiers and price anchors. AI designs the wrapper while you set the positioning.",
    icon: "package",
  },
  {
    key: "publish",
    name: "List & Launch",
    tagline: "Marketplaces are search engines.",
    description:
      "Gumroad, Etsy, Shopify, Teachable, Udemy — each is a search engine full of buyers with wallets open. AI writes the SEO'd listing; the platform handles payments, tax and delivery.",
    icon: "store",
  },
  {
    key: "automate",
    name: "Automate Everything",
    tagline: "Delivery, upsells, email — hands off.",
    description:
      "Instant delivery, post-purchase upsells and evergreen email sequences turn a single sale into a system. Build the machine once; it prints while you sleep.",
    icon: "zap",
  },
  {
    key: "scale",
    name: "Evergreen Flywheel",
    tagline: "Periodic tweaks, compounding sales.",
    description:
      "Evergreen topics sell for years with light maintenance: a quarterly SEO refresh, a $5/day ad test, a seasonal variant, a fresh bundle. Each cycle compounds the catalog.",
    icon: "trending",
  },
];

/* -------------------------------- products --------------------------------- */

const PRODUCTS: ProductSeed[] = [
  {
    slug: "ebooks",
    name: "Ebooks & Guides",
    tagline: "20k words once, royalties forever.",
    description:
      "Niche non-fiction, how-tos and playbooks. Draft with AI, polish in your voice, sell as PDF/ePub on infinite repeat.",
    icon: "book",
    accent: "#f5b45c",
    priceLow: 9,
    priceHigh: 39,
    effort: "1 weekend",
    margin: 0.95,
    platforms: [
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "Instant delivery + built-in upsells" },
      { name: "Etsy", fee: "$0.20 + 6.5%", feePct: 0.085, note: "Massive buyer search volume" },
      { name: "Amazon KDP", fee: "30–35% royalty cut", feePct: 0.33, note: "Kindle's built-in audience" },
      { name: "Shopify", fee: "$29/mo + ~3%", feePct: 0.032, note: "Your own branded storefront" },
    ],
  },
  {
    slug: "planners",
    name: "Planners & Printables",
    tagline: "Pages people print, buy, rebuy.",
    description:
      "Budget sheets, habit trackers, teacher planners, wedding binders — instant-download PDFs with near-total margin.",
    icon: "calendar",
    accent: "#f07fa4",
    priceLow: 4,
    priceHigh: 24,
    effort: "2–3 days",
    margin: 0.97,
    platforms: [
      { name: "Etsy", fee: "$0.20 + 6.5%", feePct: 0.085, note: "The printable capital of the internet" },
      { name: "Creative Market", fee: "50% split", feePct: 0.5, note: "Design-hungry buyers" },
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "Simple checkout + workflows" },
    ],
  },
  {
    slug: "templates",
    name: "Templates & Presets",
    tagline: "Canva kits, resume sets, pitch decks.",
    description:
      "Reusable design systems — social packs, resumes, media kits, presets. You sell the share link, not the labor.",
    icon: "template",
    accent: "#5fd2e6",
    priceLow: 8,
    priceHigh: 49,
    effort: "1 week",
    margin: 0.95,
    platforms: [
      { name: "Creative Market", fee: "50% split", feePct: 0.5, note: "Premium design buyers" },
      { name: "Etsy", fee: "$0.20 + 6.5%", feePct: 0.085, note: "Enormous template search volume" },
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "Affiliates built in" },
    ],
  },
  {
    slug: "notion",
    name: "Notion Dashboards",
    tagline: "Sell systems, not software.",
    description:
      "Life OS builds, freelance CRMs, content engines. One duplicate link scales to unlimited buyers with zero support.",
    icon: "dashboard",
    accent: "#e8e8df",
    priceLow: 19,
    priceHigh: 79,
    effort: "1 week",
    margin: 0.98,
    platforms: [
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "50% affiliate tools included" },
      { name: "Notion Marketplace", fee: "~10%", feePct: 0.1, note: "Native discovery, growing fast" },
      { name: "Lemon Squeezy", fee: "5% + 50¢", feePct: 0.08, note: "Merchant of record, handles VAT" },
    ],
  },
  {
    slug: "stock",
    name: "Stock Photos & Video",
    tagline: "A render farm that pays rent.",
    description:
      "AI-generated editorial stills and b-roll clips. Every asset is a ticket that pays micro-royalties for years.",
    icon: "camera",
    accent: "#56dfae",
    priceLow: 1,
    priceHigh: 9,
    effort: "ongoing batches",
    margin: 0.9,
    platforms: [
      { name: "Adobe Stock", fee: "33% royalty to you", feePct: 0.67, note: "Best earnings per download" },
      { name: "Shutterstock", fee: "15–40% royalty", feePct: 0.72, note: "Volume buyer base" },
      { name: "Wirestock", fee: "distributes for ~15%", feePct: 0.15, note: "One upload → 20 agencies" },
    ],
  },
  {
    slug: "music",
    name: "Music Loops & SFX",
    tagline: "Loops that license themselves.",
    description:
      "Lo-fi packs, cinematic risers, UI sound kits. Generate drafts, humanize in a DAW, license to creators on autopilot.",
    icon: "music",
    accent: "#a58cff",
    priceLow: 15,
    priceHigh: 99,
    effort: "1 week / pack",
    margin: 0.96,
    platforms: [
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "Direct pack sales" },
      { name: "BeatStars", fee: "0% on Pro", feePct: 0.02, note: "Where producers shop sounds" },
      { name: "Pond5", fee: "40% royalty to you", feePct: 0.6, note: "Sync licensing marketplace" },
    ],
  },
  {
    slug: "courses",
    name: "Mini Courses",
    tagline: "Teach once, enroll forever.",
    description:
      "90-minute skill sprints. AI writes curriculum, scripts and slides; you record — or don't — and sell seats on repeat.",
    icon: "cap",
    accent: "#c9f24e",
    priceLow: 29,
    priceHigh: 199,
    effort: "2–4 weeks",
    margin: 0.9,
    platforms: [
      { name: "Teachable", fee: "$39/mo + 5%", feePct: 0.09, note: "Drip, checkout, affiliates" },
      { name: "Udemy", fee: "37% organic share", feePct: 0.63, note: "25M+ built-in learners" },
      { name: "Gumroad", fee: "10% flat", feePct: 0.1, note: "Zero-friction checkout" },
      { name: "Kajabi", fee: "$149/mo, 0% take", feePct: 0.02, note: "All-in-one for premium pricing" },
    ],
  },
];

/* --------------------------------- guides ---------------------------------- */

const GUIDES: Record<string, Record<string, GuideSeed>> = {
  ebooks: {
    ideate: {
      headline: "Mine quiet niches with loud demand",
      tools: [
        { name: "Claude", task: "Niche expansion + angle scoring" },
        { name: "Google Trends", task: "Confirm a 5-year demand floor" },
        { name: "AnswerThePublic", task: "Harvest real reader questions" },
      ],
      prompt:
        "Act as a publishing strategist. List 15 evergreen ebook topics in the [personal finance for freelancers] space. For each give: the exact reader, the core promise in 10 words, 3 existing bestsellers to differentiate from, and an evergreen-demand score from 1–10. Rank the list and defend the top pick.",
      deliverable: "A ranked shortlist and one validated angle with proof of demand",
      duration: "≈ 2 hours",
      automation:
        "Park research in a Notion 'idea pipeline' database — every future book starts 70% scoped.",
      kpi: "1 topic · 3 independent demand signals",
    },
    create: {
      headline: "AI drafts, you direct",
      tools: [
        { name: "Claude", task: "Long-form chapter drafts" },
        { name: "ChatGPT", task: "Outlines, exercises, summaries" },
        { name: "Grammarly", task: "Line edit + tone pass" },
      ],
      prompt:
        "You are a bestselling non-fiction ghostwriter. Write chapter [3] of '[title]' for [reader]. Tone: warm, direct, zero fluff. Include one short story, one named framework, and a 5-minute action step. 1,500 words. End with a bridge to the next chapter.",
      deliverable: "12–20k word draft, rewritten in your voice",
      duration: "1 weekend",
      automation:
        "A saved 'voice sheet' prompt keeps every chapter consistent across this book and the next.",
      kpi: "Full draft + one human polish pass",
    },
    package: {
      headline: "Dress a $9 file like a $39 product",
      tools: [
        { name: "Midjourney", task: "Cover art directions" },
        { name: "Canva", task: "Interior layout + 3D mockups" },
        { name: "ChatGPT", task: "Back-cover copy + price tiers" },
      ],
      prompt:
        "Design a 1600×2560 ebook cover concept for '[title]': minimal editorial style, [amber / off-black] palette, strong negative space for the title in a bold serif, subtle grain texture, no rendered text. Give 3 variations, each with a different visual metaphor for [core promise].",
      deliverable: "PDF + ePub, 3D mockups, two tiers (book / book + workbook)",
      duration: "≈ 3 hours",
      automation:
        "Save the Canva file as a brand template — every future ebook packages in minutes.",
      kpi: "Cover legible at 120px thumbnail",
    },
    publish: {
      headline: "Listings for search robots and tired humans",
      tools: [
        { name: "ChatGPT", task: "SEO listing copy" },
        { name: "eRank", task: "Tag + keyword research" },
        { name: "Gumroad + Etsy", task: "Payments, tax, instant delivery" },
      ],
      prompt:
        "Write a marketplace listing for my ebook '[title]': a 160-character hook, a benefit-led description with scannable bullets, 13 SEO tags mixing broad and long-tail terms, and a 3-question FAQ that neutralizes the top purchase objections. Reader: [persona].",
      deliverable: "Live listings on Gumroad + Etsy with SEO'd copy",
      duration: "≈ 2 hours",
      automation:
        "Platforms auto-deliver files and handle payments — no inventory, no inboxes.",
      kpi: "Listing live · first 100 impressions logged",
    },
    automate: {
      headline: "Every buyer enters the machine",
      tools: [
        { name: "Kit (ConvertKit)", task: "Evergreen email sequence" },
        { name: "Zapier", task: "Buyer tagging + plumbing" },
        { name: "Gumroad Workflows", task: "1-click post-purchase upsells" },
      ],
      prompt:
        "Write a 5-email post-purchase sequence for buyers of '[title]': delivery + quick win (day 0), deeper tactic (day 1), personal story (day 3), pitch the $[19] companion workbook (day 5), review request with a bonus (day 7). Under 120 words each, plain-text feel, one CTA per email.",
      deliverable: "Evergreen sequence + order-bump upsell + review flywheel",
      duration: "≈ 4 hours",
      automation:
        "Buyers auto-tagged → sequenced → upsold → asked for reviews. Zero touch.",
      kpi: "Upsell take-rate ≥ 8%",
    },
    scale: {
      headline: "Feed the flywheel quarterly",
      tools: [
        { name: "ChatGPT", task: "Bundle + price-test ideation" },
        { name: "Pinterest", task: "Evergreen traffic pins" },
        { name: "Meta Ads", task: "$5/day creative tests" },
      ],
      prompt:
        "Here are my last 90 days of ebook sales data: [paste]. Identify the best-converting traffic source, propose 5 bundle ideas pairing this title with adjacent products I could build next, and draft 3 price-test hypotheses with predicted revenue impact.",
      deliverable: "Quarterly playbook: 1 SEO refresh, 1 bundle, 1 ad test",
      duration: "≈ 2 hrs / month",
      automation:
        "Evergreen pins + ads point at evergreen listings — set a ROAS floor, review monthly.",
      kpi: "Sales/mo stable or climbing",
    },
  },
  planners: {
    ideate: {
      headline: "Combine an audience with an obsession",
      tools: [
        { name: "eRank", task: "Etsy demand + competition data" },
        { name: "ChatGPT", task: "Niche × use-case combos" },
        { name: "Pinterest Trends", task: "Visual demand cycles" },
      ],
      prompt:
        "List 15 printable planner niches formed by combining an audience [teachers, nurses, ADHD adults, brides] with a job [budgeting, meal planning, lesson planning, habit tracking]. For each: estimated competition, 3 long-tail buyer keywords, and one differentiation twist nobody is doing.",
      deliverable: "One niche + five long-tail keywords banked",
      duration: "≈ 2 hours",
      automation: "Keep a keyword bank in Notion — it pre-writes every future listing.",
      kpi: "Keyword with < 5k competing listings",
    },
    create: {
      headline: "Spec the pages, then snap the grid",
      tools: [
        { name: "ChatGPT", task: "Page inventory + field specs" },
        { name: "Canva", task: "Master layouts" },
        { name: "Midjourney", task: "Decorative art + textures" },
      ],
      prompt:
        "Design the page-by-page specification for a [niche] printable planner: exactly 24 page types, each with purpose, input fields, and layout notes. Prioritize page types that 5-star reviews mention most on competing planners. Output as a table I can build from directly in Canva.",
      deliverable: "20–30 page PDF set in US Letter + A4",
      duration: "1–2 days",
      automation:
        "Build one master Canva grid — reskinning for a new niche takes an hour.",
      kpi: "Test-printed, filled in, no dead fields",
    },
    package: {
      headline: "Sell the lifestyle, not the PDF",
      tools: [
        { name: "Canva", task: "Mockup scenes" },
        { name: "Placeit", task: "Styled lifestyle shots" },
        { name: "ChatGPT", task: "Bundle strategy + titles" },
      ],
      prompt:
        "Create 5 listing-image concepts for a [niche] planner. For each: describe the scene, props, lighting, and angle, plus one short benefit line to overlay. The first image must read clearly as a thumbnail and name the exact planner type in under 6 words.",
      deliverable: "6 mockups + 3-tier bundle (basic / plus stickers / commercial)",
      duration: "≈ 3 hours",
      automation:
        "Mockups live in one reusable template — future planners slot straight in.",
      kpi: "Thumbnail legible at 170px",
    },
    publish: {
      headline: "Etsy is a search engine. Feed it.",
      tools: [
        { name: "Etsy", task: "Instant-download storefront" },
        { name: "ChatGPT", task: "Tags + description" },
        { name: "eRank", task: "Rank tracking" },
      ],
      prompt:
        "Write an Etsy listing for my [niche] planner: 13 tags mixing broad + long-tail, a description that opens on the buyer's pain in the first sentence, crystal-clear size/format details, and instant-download instructions that prevent the 3 most common support messages.",
      deliverable: "3 live listings (single · bundle · commercial tier)",
      duration: "≈ 2 hours",
      automation:
        "Etsy's instant download delivers every file — fulfillment you never touch.",
      kpi: "Search CTR ≥ 3%",
    },
    automate: {
      headline: "Auto-messages that print money",
      tools: [
        { name: "Etsy auto-reply", task: "Instant thank-you + tips" },
        { name: "Kit", task: "Buyer email list" },
        { name: "Zapier", task: "Coupon + review plumbing" },
      ],
      prompt:
        "Write my Etsy post-purchase auto-message plus a 3-email sequence: (1) flawless-printing tips with settings, (2) a gentle cross-sell to the matching sticker sheet, (3) a 20%-off-next-purchase coupon sent day 6 with a review ask. Warm, brief, zero pressure.",
      deliverable: "Auto-messages + coupon ladder + review flow",
      duration: "≈ 3 hours",
      automation:
        "Favorited-but-not-bought browsers get recovered by Etsy's targeted offers automatically.",
      kpi: "Review rate ≥ 10% of orders",
    },
    scale: {
      headline: "Seasons are free relaunches",
      tools: [
        { name: "ChatGPT", task: "Seasonal variant planning" },
        { name: "Canva", task: "Colorway swaps" },
        { name: "Pinterest", task: "Evergreen pin loop" },
      ],
      prompt:
        "Here are my Etsy stats: [paste]. Pick the 3 listings most worth seasonal variants (New Year, spring reset, back-to-school, Q4 gifting) and for each give: the new title, 13 fresh tags, palette direction, and how many weeks before the season it must go live.",
      deliverable: "Seasonal calendar + 2 fresh colorways per quarter",
      duration: "≈ 2 hrs / month",
      automation: "Pinterest pins resurface seasonally on their own — plant once, harvest yearly.",
      kpi: "Repeat-buyer rate climbing QoQ",
    },
  },
  templates: {
    ideate: {
      headline: "Sell speed to people with deadlines",
      tools: [
        { name: "ChatGPT", task: "Audience pain mapping" },
        { name: "Etsy / Creative Market", task: "Gap spotting in search" },
        { name: "Instagram / X", task: "Visual trend scans" },
      ],
      prompt:
        "List 15 template product ideas for [real estate agents / wedding planners / fitness coaches]. For each: the exact format (Instagram pack, media kit, pitch deck, resume set), the platform with highest purchase intent, the price ceiling buyers already accept, and one underserved style direction.",
      deliverable: "One audience × format bet with a style angle",
      duration: "≈ 2 hours",
      automation: "Log every bet in a backlog — the catalog roadmap writes itself.",
      kpi: "Chosen niche has ≤ 2 dominant sellers",
    },
    create: {
      headline: "Build a system, not thirty files",
      tools: [
        { name: "Canva", task: "Editable share-link templates" },
        { name: "Midjourney", task: "Textures + hero art" },
        { name: "ChatGPT", task: "Placeholder copy that sells the layout" },
      ],
      prompt:
        "Design the master spec for a [format] template pack for [audience]: 30 layouts across [5 content types], a 2-font + 4-color system, spacing rules, and instructions a total beginner could follow. Every layout must survive the customer swapping in their own photo.",
      deliverable: "30-layout master pack with editable share links",
      duration: "≈ 1 week",
      automation: "One design system → endless SKUs by swapping palette + imagery.",
      kpi: "A stranger can restyle a layout in < 5 min",
    },
    package: {
      headline: "License tiers do the upselling",
      tools: [
        { name: "ChatGPT", task: "Licensing terms + tier naming" },
        { name: "Canva", task: "Preview sheets" },
        { name: "CapCut", task: "15-sec scroll-through reels" },
      ],
      prompt:
        "Write licensing terms for my template pack across three tiers — personal, commercial, extended commercial — in plain English, plus tier names and prices that anchor the middle tier as the obvious choice. Then write the one-line 'what you can / can't do' summary for the listing images.",
      deliverable: "3 license tiers + preview sheet + 15-sec scroll video",
      duration: "≈ 3 hours",
      automation: "A single 'how to use' PDF kills 90% of support questions.",
      kpi: "Middle tier outsells base 3:1",
    },
    publish: {
      headline: "Same pack, three storefronts",
      tools: [
        { name: "Creative Market", task: "Design-buyer traffic" },
        { name: "Etsy", task: "Search volume" },
        { name: "Gumroad", task: "Zero-friction + affiliates" },
      ],
      prompt:
        "Adapt my template pack listing for [Creative Market / Etsy / Gumroad]: platform-specific title formulas, the first image's composition, the exact tag set, and a description front-loaded with outcomes (what the buyer achieves), not features (what's inside).",
      deliverable: "Listings live on 3 marketplaces",
      duration: "≈ 2 hours",
      automation:
        "Every storefront auto-delivers the PDF with share links — no manual fulfillment anywhere.",
      kpi: "First sale within 7 days",
    },
    automate: {
      headline: "The commercial-tier upsell machine",
      tools: [
        { name: "Kit", task: "5-email buyer sequence" },
        { name: "Zapier", task: "Cross-platform buyer sync" },
        { name: "Gumroad Affiliates", task: "30% partner cut" },
      ],
      prompt:
        "Write a 4-email sequence for template buyers: deliver + fastest-start guide (day 0), 3 pro restyle tricks (day 2), pitch the extended commercial license with a 24-hour discount (day 4), and a request for a tagged showcase post in exchange for 30% off the next pack (day 7).",
      deliverable: "Upsell sequence + affiliate recruiting page",
      duration: "≈ 4 hours",
      automation: "Affiliates run evergreen launches you never have to.",
      kpi: "License upsell ≥ 12% of buyers",
    },
    scale: {
      headline: "Trend-jack on a calendar",
      tools: [
        { name: "ChatGPT", task: "Monthly trend scans" },
        { name: "Pinterest", task: "Free evergreen traffic" },
        { name: "Canva", task: "Palette reskins" },
      ],
      prompt:
        "Scan current visual trends in [my niche] and propose next month's template pack: the style hook, 10 rising SEO tags, a palette, and how to reskin my existing design system into it within one day. Include the Pinterest board angle to seed traffic.",
      deliverable: "1 new pack / month + a growing Pinterest loop",
      duration: "≈ 1 day / month",
      automation: "Pins keep funneling buyers with zero ongoing spend.",
      kpi: "Catalog ≥ 12 packs = portfolio effect",
    },
  },
  notion: {
    ideate: {
      headline: "Find workflows people confess to failing at",
      tools: [
        { name: "ChatGPT", task: "Pain + persona mapping" },
        { name: "r/Notion + X", task: "Confession mining" },
        { name: "Notion Marketplace", task: "Review-gap analysis" },
      ],
      prompt:
        "List 12 Notion dashboard ideas for [freelancers / PhD students / content creators]. For each: the recurring pain (quote a real complaint), the 5 features reviewers beg for, how many reviews the current bestseller has, and the one viral hook that would make someone share it.",
      deliverable: "One validated pain + feature hit-list",
      duration: "≈ 3 hours",
      automation:
        "Screenshot every complaint into a swipe file — it becomes your marketing copy.",
      kpi: "Pain appears 10+ times across platforms",
    },
    create: {
      headline: "Architect a system worth duplicating",
      tools: [
        { name: "Notion", task: "Build the real thing" },
        { name: "Claude", task: "Formula + relation design" },
        { name: "ChatGPT", task: "Onboarding docs" },
      ],
      prompt:
        "Act as a Notion-certified architect. Design the full schema for a [use-case] dashboard: every database, relation, rollup, and 3 advanced formulas with working syntax. Then spec the dashboard views so a buyer sees value within 30 seconds of duplicating. Optimize for template duplication — no broken linked views.",
      deliverable: "Working dashboard, stress-tested by 3 beta users",
      duration: "≈ 1 week",
      automation:
        "Build in a master workspace you can clone and reskin for adjacent niches.",
      kpi: "Beta user completes setup unaided in < 10 min",
    },
    package: {
      headline: "A demo video is the storefront",
      tools: [
        { name: "Screen Studio / Loom", task: "60-sec walkthrough" },
        { name: "Canva", task: "Cover + feature gallery" },
        { name: "ChatGPT", task: "Docs + changelog" },
      ],
      prompt:
        "Write the storyboard for a 60-second Notion template demo: a hook line in the first 3 seconds naming the pain, 5 feature beats in order of wow, and a closing frame with the price and guarantee. Keep captions large — most viewers watch muted.",
      deliverable: "Duplicate link, guided docs, demo video",
      duration: "≈ 1 day",
      automation: "Docs live inside the template — updates ship to future buyers instantly.",
      kpi: "Demo completion rate ≥ 60%",
    },
    publish: {
      headline: "Launch where Notion nerds congregate",
      tools: [
        { name: "Notion Marketplace", task: "Native discovery" },
        { name: "Gumroad", task: "Checkout + affiliates" },
        { name: "Product Hunt", task: "Launch-day spike" },
      ],
      prompt:
        "Write my Notion Marketplace listing and Product Hunt first comment for '[template]': a tagline under 8 words, three benefit bullets tied to time saved, an honest 'who this is NOT for' line, and the launch-day offer. Include the 5 most-searched marketplace keywords for this category.",
      deliverable: "Marketplace listing + PH launch kit + affiliate program live",
      duration: "≈ 2 days",
      automation: "Gumroad delivers the duplicate link on purchase — zero-touch fulfillment.",
      kpi: "Launch week ≥ 20 sales",
    },
    automate: {
      headline: "The free-lite → pro pipeline",
      tools: [
        { name: "Kit", task: "Nurture sequence" },
        { name: "Gumroad", task: "Versioned upgrades" },
        { name: "Zapier", task: "Buyer → email sync" },
      ],
      prompt:
        "Design my free-lite-to-pro funnel for this Notion template: the lite version's exact feature fence, a 5-email nurture sequence that teaches one power move per email, the upgrade pitch moment, and a 'lifetime updates' tier priced to make Pro look cheap.",
      deliverable: "Lite lead magnet + 5-email upgrade engine",
      duration: "≈ 4 hours",
      automation: "Every lite download becomes an automated sales rep.",
      kpi: "Lite→Pro conversion ≥ 8%",
    },
    scale: {
      headline: "Affiliates compound while you sleep",
      tools: [
        { name: "Gumroad Affiliates", task: "50% creator payouts" },
        { name: "X + YouTube creators", task: "Review units" },
        { name: "ChatGPT", task: "Update-log marketing" },
      ],
      prompt:
        "Build a recruit-and-activate plan for Notion affiliates: write the outreach DM to a [niche] creator with 10–50k followers, spec the affiliate kit contents (demo assets, swipe copy, 50% cut), and draft a monthly 'template of the month' angle they can publish in 10 minutes.",
      deliverable: "10 active affiliates + quarterly feature drops",
      duration: "≈ 3 hrs / month",
      automation: "Affiliates post evergreen reviews that rank and keep converting.",
      kpi: "≥ 40% of revenue from partners",
    },
  },
  stock: {
    ideate: {
      headline: "Shoot what buyers search and can't find",
      tools: [
        { name: "Adobe Stock Insights", task: "Trend + keyword gaps" },
        { name: "ChatGPT", task: "Shot-list generation" },
        { name: "Pinterest / Behance", task: "Visual demand signals" },
      ],
      prompt:
        "List 15 underserved stock media themes with year-round commercial demand (think: remote-team authenticity, sustainable packaging, telehealth). For each: a 10-shot list with varied compositions, the exact keywords buyers search, and the season when downloads spike.",
      deliverable: "3 themes × 10-shot lists, keyworded",
      duration: "≈ 2 hours",
      automation: "Keep a rolling shot-list board — every generation session starts loaded.",
      kpi: "Themes with rising searches + thin supply",
    },
    create: {
      headline: "Generate volume, curate ruthlessly",
      tools: [
        { name: "Midjourney / Flux", task: "Editorial-grade stills" },
        { name: "Runway", task: "4-sec b-roll clips" },
        { name: "Topaz", task: "Upscale + clean artifacts" },
      ],
      prompt:
        "Editorial stock photograph: [scene — diverse team reviewing packaging prototypes in a sunlit studio]. Soft window light, 35mm lens, shallow depth of field, authentic candid energy, generous negative space for headline copy, muted warm palette. --ar 4:5 --style raw",
      deliverable: "100 curated, artifact-free assets per batch",
      duration: "≈ 1 day / 100 assets",
      automation: "Prompt sheets per theme make each batch a repeatable recipe.",
      kpi: "Keep rate ≥ 40% of generations",
    },
    package: {
      headline: "Metadata is the product",
      tools: [
        { name: "ChatGPT", task: "Titles + keyword batches" },
        { name: "Wirestock", task: "Auto-metadata + distribution" },
        { name: "Lightroom", task: "Batch color consistency" },
      ],
      prompt:
        "Write stock metadata for this image: [describe]. Give a 70-character natural-language title, exactly 45 single-word keywords ordered by relevance, and the best category. Front-load the 7 highest-intent keywords. No spam, no trademark terms.",
      deliverable: "Fully keyworded batch, upload-ready CSV",
      duration: "≈ 2 hrs / 100 assets",
      automation: "Wirestock auto-submits one upload to 20+ agencies at once.",
      kpi: "Zero metadata rejections",
    },
    publish: {
      headline: "One upload, every marketplace",
      tools: [
        { name: "Wirestock", task: "Multi-agency distribution" },
        { name: "Adobe Stock", task: "Highest royalty per download" },
        { name: "Shutterstock", task: "Volume buyer base" },
      ],
      prompt:
        "Audit my last upload batch's rejection reasons: [paste]. Categorize each rejection (technical, IP, metadata), rewrite my generation prompts and metadata rules to eliminate the top two causes, and give me an accept-rate checklist to run before every future upload.",
      deliverable: "Portfolio live across 3+ agencies",
      duration: "≈ 1 hour",
      automation:
        "Agencies handle licensing, payments and takedowns — you never touch a buyer.",
      kpi: "Accept rate ≥ 85%",
    },
    automate: {
      headline: "A conveyor belt, not a craft fair",
      tools: [
        { name: "Sheets + Zapier", task: "Batch tracking" },
        { name: "ChatGPT", task: "Bulk metadata jobs" },
        { name: "Calendar", task: "Fixed upload cadence" },
      ],
      prompt:
        "Design my monthly stock production pipeline: a tracker schema (theme, status, keywords, agencies, earnings), a weekly rhythm that ships 100 assets in under 6 total hours, and the automation hooks (bulk metadata, auto-distribution) that remove every manual step.",
      deliverable: "Repeatable monthly production system",
      duration: "≈ 3 hours to set up",
      automation: "The conveyor runs on a checklist — batch, keyword, upload, repeat.",
      kpi: "≤ 4 hrs per 100 uploads",
    },
    scale: {
      headline: "Portfolios pay annuities",
      tools: [
        { name: "ChatGPT", task: "Earnings-per-theme analysis" },
        { name: "Adobe Stock trends", task: "Quarterly trend refresh" },
        { name: "Runway", task: "Shift to higher-margin video" },
      ],
      prompt:
        "Here are my per-theme earnings: [paste]. Rank themes by revenue per asset, tell me which 3 to double, which to kill, and which trending themes I'm missing. Then draft a 90-day plan that shifts 20% of output to video clips, which earn 5–10× per download.",
      deliverable: "1,000+ asset portfolio, weighted by earnings data",
      duration: "≈ 2 hrs / month",
      automation: "Old assets keep selling — every batch raises the floor.",
      kpi: "$ per asset / month trending up",
    },
  },
  music: {
    ideate: {
      headline: "Score the videos everyone is filming",
      tools: [
        { name: "ChatGPT", task: "Creator use-case mapping" },
        { name: "Artlist / Epidemic", task: "Demand scouting" },
        { name: "YouTube search", task: "'No copyright music' niches" },
      ],
      prompt:
        "List 12 loop/SFX pack ideas for content creators [lo-fi study beats, cinematic tension risers, cozy ambience, UI click kits]. For each: the creator persona, the mood keywords they search, the competing packs' review counts, and a sonic signature that would make mine recognizable.",
      deliverable: "One pack concept with a signature sound",
      duration: "≈ 2 hours",
      automation: "Bookmark the top 20 'type' searches — your roadmap in their words.",
      kpi: "Niche with fanatic creators + weak supply",
    },
    create: {
      headline: "AI sketches, the DAW signs",
      tools: [
        { name: "Suno / Udio", task: "Loop drafts + ideas" },
        { name: "Ableton / Logic", task: "Humanize, mix, stems" },
        { name: "LANDR", task: "Instant masters" },
      ],
      prompt:
        "Create a 90-second seamless [lo-fi] loop at [82] BPM: dusty Rhodes chords, vinyl crackle, swung brushed drums, warm sub bass, no vocals. Must loop perfectly for video background use. Provide stems for drums, harmony and bass so editors can mute layers.",
      deliverable: "10 loops + stems, mixed and mastered",
      duration: "≈ 1 week / pack",
      automation:
        "A fixed chain (draft → humanize → master template) makes pack two three times faster.",
      kpi: "Loops survive a 10-minute repeat test",
    },
    package: {
      headline: "Cut for editors, licensed for lawyers",
      tools: [
        { name: "ChatGPT", task: "License tiers + README" },
        { name: "Canva", task: "Pack artwork" },
        { name: "Descript", task: "Preview reel with waveforms" },
      ],
      prompt:
        "Write license terms for my loop pack across personal / creator / broadcast tiers in plain English, plus the README covering BPM/key labeling, stem usage and attribution rules. Then name the three tiers and price them so the middle 'creator' tier is the no-brainer.",
      deliverable: "Pack + 15/30/60-sec cuts + 3 license tiers",
      duration: "≈ 1 day",
      automation: "Every file BPM/key labeled — buyers self-serve, support stays silent.",
      kpi: "Editor drops a loop within 60 seconds of unzip",
    },
    publish: {
      headline: "Sell where editors already dig",
      tools: [
        { name: "Gumroad", task: "Direct pack sales" },
        { name: "BeatStars", task: "Producer marketplace" },
        { name: "Pond5", task: "Sync licensing royalties" },
      ],
      prompt:
        "Write my loop-pack listing for [platform]: a title matching exact search phrases ('lo-fi study loop pack royalty free'), a description structured by use-case (vlog, podcast, ad), the 15 highest-intent tags, and a pricing table that positions the creator tier as best value.",
      deliverable: "Listings on 3 marketplaces with royalty structure set",
      duration: "≈ 2 hours",
      automation: "License PDFs auto-generate and attach to every delivery.",
      kpi: "First sync license within 30 days",
    },
    automate: {
      headline: "A YouTube channel that sells for you",
      tools: [
        { name: "Kit", task: "Buyer sequences" },
        { name: "Zapier", task: "Delivery + tagging" },
        { name: "YouTube", task: "1-hour mix funnels" },
      ],
      prompt:
        "Script my evergreen YouTube funnel: a 1-hour '[mood] mix' video built from pack loops (title, chapters, description funneling to the pack), a pinned-comment offer, and the 4-email buyer sequence: stems bonus (day 0), editing tricks (day 2), creator-tier upgrade (day 5), new-pack preview (day 10).",
      deliverable: "Auto-licensing + YouTube funnel + buyer sequence",
      duration: "≈ 4 hours",
      automation: "Each mix video is a 24/7 salesperson that never sleeps.",
      kpi: "≥ 2% of viewers click through",
    },
    scale: {
      headline: "Packs feed packs",
      tools: [
        { name: "ChatGPT", task: "Catalog gap analysis" },
        { name: "YouTube Analytics", task: "Loop-to-view insights" },
        { name: "Producer collabs", task: "Cross-pack promos" },
      ],
      prompt:
        "Analyze my pack catalog and YouTube stats: [paste]. Identify which moods retain viewers longest, propose the next 3 packs (one collab partner per pack + swap-promo plan), and design a full-catalog bundle priced to raise average order value by 40%.",
      deliverable: "Quarterly release calendar + complete-catalog bundle",
      duration: "≈ 3 hrs / month",
      automation: "Old packs keep charting in playlists — the catalog is the funnel.",
      kpi: "AOV ≥ $35 via bundles",
    },
  },
  courses: {
    ideate: {
      headline: "Sell a transformation, not information",
      tools: [
        { name: "ChatGPT", task: "Outcome-first ideation" },
        { name: "Udemy Insights", task: "Demand signals" },
        { name: "Reddit / communities", task: "Pain verbatim" },
      ],
      prompt:
        "List 12 mini-course ideas (under 2 hours) teaching [skill]. For each: the before→after transformation in one sentence, the module skeleton, the best-selling Udemy signal (students + reviews) proving demand, and why a premium platform could charge 5× Udemy's price for it.",
      deliverable: "One course promise with proven pull",
      duration: "≈ 3 hours",
      automation: "Collect pain quotes verbatim — they become your landing page headlines.",
      kpi: "Comparable course with 10k+ students",
    },
    create: {
      headline: "The curriculum writes the first draft",
      tools: [
        { name: "Claude", task: "Curriculum + lesson scripts" },
        { name: "Canva", task: "Slide system + worksheets" },
        { name: "Screen Studio", task: "Crisp screen recordings" },
      ],
      prompt:
        "Write the complete curriculum for a 90-minute course '[title]': 6 modules × 3 lessons. Each lesson gets a learning outcome, a 3-beat script (hook, demo, recap), and one worksheet prompt. Then draft module 1 verbatim in a confident, jargon-free teacher voice.",
      deliverable: "18 lessons scripted, slides + worksheets templated",
      duration: "≈ 1–2 weeks",
      automation: "One slide master + script sheet = reskin future courses in days.",
      kpi: "Beta student finishes in one sitting",
    },
    package: {
      headline: "The trailer sells the seat",
      tools: [
        { name: "ChatGPT", task: "Trailer script + landing copy" },
        { name: "Canva", task: "Thumbnail + workbook" },
        { name: "CapCut", task: "60-sec trailer edit" },
      ],
      prompt:
        "Write my 60-second course trailer script: open on the painful 'before', show 3 transformation moments from real lessons, flash the outcomes ('after module 3 you can…'), close on guarantee + price anchor. Then write the landing hero: headline, 3 outcome bullets, one objection-smashing FAQ.",
      deliverable: "Trailer, workbook, landing page",
      duration: "≈ 2 days",
      automation: "The workbook doubles as a lead magnet for the email funnel.",
      kpi: "Trailer watch-through ≥ 50%",
    },
    publish: {
      headline: "Owned platform for margin, Udemy for reach",
      tools: [
        { name: "Teachable / Kajabi", task: "Drip + checkout" },
        { name: "Udemy", task: "25M built-in learners" },
        { name: "Gumroad", task: "Zero-friction alt checkout" },
      ],
      prompt:
        "Write two listings for '[course]': (1) a Udemy-optimized one — title with primary keyword, 5 search-driven subtitles, price-tier strategy for their promo engine; (2) a premium Teachable one — outcome-led headline, curriculum as benefits, 3 testimonial slots, and a $[99] anchor with a payment-plan option.",
      deliverable: "Course live on owned platform + Udemy",
      duration: "≈ 2 days",
      automation: "Drip schedules, certificates and payments run platform-side.",
      kpi: "First 10 enrollments in launch week",
    },
    automate: {
      headline: "An evergreen enrollment engine",
      tools: [
        { name: "Kit", task: "Lead-magnet → launch sequence" },
        { name: "Zapier", task: "Webinar + buyer plumbing" },
        { name: "Platform automations", task: "Drip + completion nudges" },
      ],
      prompt:
        "Build my evergreen funnel: a free 'starter kit' lead magnet derived from lesson 1, a 5-email nurture that teaches real wins and pitches enrollment on day 4 with a 48-hour bonus, an abandoned-checkout rescue email, and an order-bump offering the $[19] template pack at checkout.",
      deliverable: "Lead magnet + 5-email engine + order bump",
      duration: "≈ 1 day",
      automation: "Every lead enters the same machine — enrollments arrive on autopilot.",
      kpi: "Sequence→sale conversion ≥ 3%",
    },
    scale: {
      headline: "Refresh rarely, bundle often",
      tools: [
        { name: "ChatGPT", task: "Review-mining refreshes" },
        { name: "Affiliates", task: "30–40% partner program" },
        { name: "Meta / YouTube Ads", task: "Evergreen creative tests" },
      ],
      prompt:
        "Using my course reviews and refund reasons: [paste] — list the 3 lessons to re-record, the 2 most-requested adjacent topics (my next course), and design a 'course + templates + ebook' bundle at $[149] with exact copy for each tier's value stack.",
      deliverable: "Annual refresh + adjacent course + flagship bundle",
      duration: "≈ 4 hrs / month",
      automation: "Affiliates and evergreen ads keep seats filled between launches.",
      kpi: "Refund rate < 5% · AOV rising",
    },
  },
};

/* --------------------------------- seeding --------------------------------- */

export async function seedAll() {
  await db.delete(planSteps);
  await db.delete(plans);
  await db.delete(stageGuides);
  await db.delete(stages);
  await db.delete(productTypes);

  await db.insert(productTypes).values(
    PRODUCTS.map((p, i) => ({
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      description: p.description,
      icon: p.icon,
      accent: p.accent,
      priceLow: p.priceLow,
      priceHigh: p.priceHigh,
      effort: p.effort,
      margin: p.margin,
      platforms: p.platforms,
      sortOrder: i,
    })),
  );

  await db.insert(stages).values(
    STAGES.map((s, i) => ({
      key: s.key,
      name: s.name,
      tagline: s.tagline,
      description: s.description,
      icon: s.icon,
      sortOrder: i,
    })),
  );

  const guideRows = [];
  for (const [productSlug, perProduct] of Object.entries(GUIDES)) {
    for (const [stageKey, g] of Object.entries(perProduct)) {
      guideRows.push({
        productSlug,
        stageKey,
        headline: g.headline,
        tools: g.tools,
        prompt: g.prompt,
        deliverable: g.deliverable,
        duration: g.duration,
        automation: g.automation,
        kpi: g.kpi,
      });
    }
  }
  await db.insert(stageGuides).values(guideRows);

  return {
    products: PRODUCTS.length,
    stages: STAGES.length,
    guides: guideRows.length,
  };
}
