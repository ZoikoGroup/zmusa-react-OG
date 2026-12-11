"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import {
  Check,
  Gift,
  MapPin,
  Minus,
  MonitorPlay,
  Music,
  Plus,
  Sparkles,
  Timer,
  Wifi,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "./holiday.module.css";

const display = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--hs-font-display",
});

const IMG = "/img/holiday-sale-2026";

// Offer ends Jan 10, 2027, 11:59 PM Eastern.
const OFFER_END = new Date("2027-01-10T23:59:00-05:00").getTime();
const SAMPLE_TAX_RATE = 0.12;
const MAX_LINES = 5;

const PLANS = [
  {
    id: "lite",
    name: "ZoikoLite",
    use: "Light use",
    price: 15,
    img: `${IMG}/plan-lite-woman-laptop.webp`,
    alt: "A woman in glasses smiling at her phone beside a laptop",
    tags: ["Messages & calls", "Maps on the go", "Music on Wi-Fi"],
    features: ["5 GB premium data", "2 GB mobile hotspot", "Talk & text: see plan details"],
  },
  {
    id: "core",
    name: "ZoikoCore",
    use: "Everyday",
    price: 25,
    img: `${IMG}/plan-core-couple-coffee.webp`,
    alt: "A couple laughing at a phone over coffee",
    tags: ["Daily social & video", "Streaming music", "Occasional hotspot"],
    features: ["10 GB premium data", "4 GB mobile hotspot", "Talk & text: see plan details"],
  },
  {
    id: "max",
    name: "ZoikoMax",
    use: "Heavy use",
    price: 50,
    img: `${IMG}/plan-max-friends-phones.webp`,
    alt: "A group of friends looking at their phones together",
    tags: ["HD streaming", "Regular hotspot", "Working on the go"],
    features: ["20 GB premium data", "10 GB mobile hotspot", "Talk & text: see plan details"],
  },
];

const USAGE = [
  { id: "wifi", title: "Mostly on Wi-Fi", sub: "Messages, calls, maps", plan: "lite", Icon: Wifi },
  { id: "go", title: "Every day, on the go", sub: "Social, music, some video", plan: "core", Icon: MapPin },
  { id: "always", title: "All the time", sub: "Streaming, hotspot, work", plan: "max", Icon: MonitorPlay },
];

const CHECKLIST = [
  "New customers",
  "Selected monthly plans",
  "Bring your own phone",
  "Standard price from month 7",
  "One offer per new line",
  "Taxes & fees extra",
];

const GIFTS = [
  {
    tag: "To: someone special",
    title: "Gift a line",
    text: "Add a line for someone you love. They bring their own phone; each eligible new line gets its own 6 months at half price.",
    img: `${IMG}/gift-someone-special.webp`,
    alt: "A young man in a Santa jacket waving at his phone beside a Christmas tree",
  },
  {
    tag: "To: the whole family",
    title: "Switch as a family",
    text: "Moving everyone over this season? See the first-year cost for up to 5 lines, before and after the offer.",
    img: `${IMG}/gift-whole-family.webp`,
    alt: "A family crowded around a table, laughing at their phones",
  },
  {
    tag: "To: me, from me",
    title: "Leave prepaid behind",
    text: "Keep the phone you love and, where eligible, your number. Move to a monthly plan without buying a new device.",
    img: `${IMG}/gift-leave-prepaid.webp`,
    alt: "A smartphone charging on a bedside table",
  },
];

const STEPS = [
  {
    title: "Check your phone works",
    text: "Make sure your phone is unlocked and compatible with our network.",
    link: "Check compatibility",
    href: "/check-compatibility",
  },
  {
    title: "Pick a holiday plan",
    text: "Answer one question and we'll suggest the best fit, with your first-year total.",
    link: "Find my plan",
    href: "#holiday-plans",
  },
  {
    title: "Keep or get a number",
    text: "Bring your number where eligible. Keep your old service until the transfer completes.",
    link: "Keep your number",
    href: "/switch",
  },
  {
    title: "Activate and save",
    text: "Activate with eSIM or SIM. Half price runs for your first 6 paid months.",
    link: "Activation help",
    href: "/how-to-activate-sim",
  },
];

const CALENDAR = [
  {
    id: "christmas",
    date: "Dec 12–24",
    title: "Christmas",
    text: "The holiday offer launches on selected bring-your-own-phone plans.",
    start: "2026-12-12T00:00:00-05:00",
    end: "2026-12-25T00:00:00-05:00",
    icon: "tree",
  },
  {
    id: "newyear",
    date: "Dec 26 – Jan 10",
    title: "Boxing Day & New Year",
    text: "The same offer continues. Nothing new, nothing reset.",
    start: "2026-12-25T00:00:00-05:00",
    end: "2027-01-10T23:59:00-05:00",
    icon: "burst",
  },
  {
    id: "ends",
    date: "Jan 10, 11:59 PM",
    title: "Offer ends",
    text: "The holiday price is no longer available for new activations after this time.",
    icon: "timer",
  },
];

const FAQS = [
  {
    q: "Who can get the holiday offer?",
    a: "New customers who bring their own unlocked, compatible phone and activate a new line on a selected monthly plan (ZoikoLite, ZoikoCore or ZoikoMax) before the offer ends.",
  },
  {
    q: "What happens after 6 months?",
    a: "From month 7 your plan moves to its standard monthly price. Nothing else about your plan changes, and you can change or cancel your plan as usual.",
  },
  {
    q: "Do I get a phone with this offer?",
    a: "No. This is a bring-your-own-phone offer and doesn't include a device. If you need a phone, you can shop phones separately.",
  },
  {
    q: "Can I add lines for my family?",
    a: "Yes. Each eligible new line gets the offer once, so every new line on a selected plan gets its own 6 months at half price.",
  },
  {
    q: "Can I combine it with other offers?",
    a: "The holiday offer can't be combined with other plan discounts or promotional pricing on the same line.",
  },
  {
    q: "Are taxes and fees included in the prices?",
    a: "No. Prices are per line, before taxes and fees. Your exact taxes and fees depend on where you live and are shown at checkout before you pay.",
  },
  {
    q: "Can I keep my number?",
    a: "Yes, where eligible. Keep your old service active until the number transfer completes, then your Zoiko line takes over.",
  },
  {
    q: "When does the offer end?",
    a: "The offer ends January 10, 2027 at 11:59 PM ET. We won't extend or restart the countdown.",
  },
];

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

const firstYear = (price) => price * 0.5 * 6 + price * 6;

/* ---------- decorative pieces ---------- */

const BULB_COLORS = ["#E0115F", "#F5A623", "#12965A", "#F472B6", "#FFFFFF"];

function StringLights({ dark = false, count = 26 }) {
  return (
    <div className={`${styles.lights} ${dark ? styles.lightsDark : ""}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={styles.lightSeg} viewBox="0 0 120 34" preserveAspectRatio="none">
          <path d="M0 4 Q30 22 60 4 Q90 22 120 4" fill="none" stroke="currentColor" strokeWidth="2" />
          {[15, 45, 75, 105].map((x, j) => {
            const color = BULB_COLORS[(i * 4 + j) % BULB_COLORS.length];
            const y = 14;
            return (
              <g key={x} className={styles.bulb} style={{ animationDelay: `${((i + j) % 5) * 0.4}s` }}>
                <rect x={x - 2} y={y - 3} width="4" height="4" rx="1" fill="#3c5a3a" />
                <ellipse cx={x} cy={y + 6} rx="4" ry="6" fill={color} />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

function Snowflake({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none">
        {[0, 60, 120].map((r) => (
          <g key={r} transform={`rotate(${r} 100 100)`}>
            <line x1="100" y1="10" x2="100" y2="190" />
            <polyline points="80,25 100,45 120,25" />
            <polyline points="80,175 100,155 120,175" />
            <polyline points="88,60 100,72 112,60" />
            <polyline points="88,140 100,128 112,140" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Ornament({ color, left, drop, size = 20 }) {
  return (
    <span className={styles.ornament} style={{ left, "--drop": `${drop}px`, "--size": `${size}px` }} aria-hidden="true">
      <span className={styles.ornamentBall} style={{ background: color }} />
    </span>
  );
}

function Stepper({ value, onChange, label = "Lines" }) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Remove a line"
      >
        <Minus size={16} />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(MAX_LINES, value + 1))}
        disabled={value >= MAX_LINES}
        aria-label="Add a line"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

/* ---------- page ---------- */

export default function HolidaySale() {
  const [usage, setUsage] = useState("go");
  const [priceMode, setPriceMode] = useState("month");
  const [pick, setPick] = useState("core");
  const [lines, setLines] = useState(2);
  const [withTax, setWithTax] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [now, setNow] = useState(null);

  // Clock is client-only so server and client markup match.
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  const countdown = useMemo(() => {
    if (now === null) return null;
    const ms = Math.max(0, OFFER_END - now);
    return {
      days: Math.floor(ms / 86400000),
      hours: Math.floor((ms / 3600000) % 24),
      mins: Math.floor((ms / 60000) % 60),
    };
  }, [now]);

  const bestFit = USAGE.find((u) => u.id === usage).plan;
  const pickedPlan = PLANS.find((p) => p.id === pick);

  const chooseUsage = (u) => {
    setUsage(u.id);
    setPick(u.plan);
  };

  const calc = useMemo(() => {
    const f = withTax ? 1 + SAMPLE_TAX_RATE : 1;
    const half = pickedPlan.price * 0.5 * lines * f;
    const full = pickedPlan.price * lines * f;
    return {
      half,
      full,
      first6: half * 6,
      last6: full * 6,
      year: half * 6 + full * 6,
      save: (full - half) * 6,
    };
  }, [pickedPlan, lines, withTax]);

  const phaseStatus = (c) => {
    if (now === null || !c.start) return null;
    const s = new Date(c.start).getTime();
    const e = new Date(c.end).getTime();
    if (now >= s && now < e) return "now";
    if (c.id === "christmas" && now < s) return "soon";
    return null;
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Promo ribbon, above the site header */}
      <div className={styles.ribbon}>
        <span className={styles.ribbonFlake} aria-hidden="true">✻</span>
        <strong>Christmas offer: 50% off your first 6 months on selected bring-your-own-phone plans. Ends January 10, 2027.</strong>
        <Link href="/terms-and-conditions">See offer terms</Link>
        <Sparkles size={14} className={styles.ribbonSpark} aria-hidden="true" />
      </div>
      <Header />
      <main className={`${styles.page} ${display.variable}`}>

        {/* Hero */}
        <section className={styles.hero}>
          <StringLights />
          <div className={styles.ornaments}>
            <Ornament color="#E0115F" left="3%" drop={30} />
            <Ornament color="#F5A623" left="7%" drop={10} size={16} />
            <Ornament color="#12965A" left="12%" drop={42} size={18} />
            <Ornament color="#FFFFFF" left="40%" drop={14} size={14} />
            <Ornament color="#E0115F" left="45%" drop={32} />
            <Ornament color="#F5A623" left="84%" drop={14} size={16} />
            <Ornament color="#12965A" left="96%" drop={32} size={18} />
          </div>

          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <span className={styles.heroBadge}>
                <span className={styles.heroBadgeIcon}><Gift size={13} /></span>
                Christmas Sale 2026
              </span>
              <h1 className={styles.heroTitle}>
                <span className={styles.titleLine}>
                  Unwrap <span className={styles.titleAccent}>50% off</span>
                </span>
                <span className={styles.titleLine}>your first 6 months.</span>
              </h1>
              <p className={styles.heroText}>
                Bring your own phone to a selected monthly plan and pay half price for your first 6 paid months.
                Your plan&rsquo;s standard price applies from month 7.
              </p>
              <div className={styles.heroBtns}>
                <a href="#holiday-plans" className={styles.btnPrimary}>See holiday plans</a>
                <Link href="/check-compatibility" className={styles.btnGhostLight}>Check my phone works</Link>
              </div>

              <div className={styles.countdown}>
                <div className={styles.countUnits} aria-hidden={countdown === null}>
                  {[
                    ["days", countdown?.days],
                    ["hours", countdown?.hours],
                    ["mins", countdown?.mins],
                  ].map(([label, v]) => (
                    <div key={label} className={styles.countUnit}>
                      <strong>{v === undefined ? "--" : String(v).padStart(2, "0")}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.countText}>
                  <strong>Offer ends January 10, 2027, 11:59 PM</strong>
                  <span>We won&rsquo;t extend or restart this countdown.</span>
                </div>
              </div>
            </div>

            <div className={styles.heroMedia}>
              <div className={styles.heroImgWrap}>
                <img
                  src={`${IMG}/hero-woman-bulldog-skyline.webp`}
                  alt="A woman in headphones smiling at her phone with her French bulldog, city skyline at dusk behind them"
                  width="600"
                  height="460"
                  fetchPriority="high"
                />
                <span className={styles.ribbonV} aria-hidden="true" />
                <span className={styles.ribbonH} aria-hidden="true" />
                <span className={styles.bow} aria-hidden="true" />
              </div>
              <div className={styles.giftCard}>
                <div className={styles.giftCardHead}>
                  <span className={styles.giftBox} aria-hidden="true" />
                  <div>
                    <strong>A gift for your plan</strong>
                    <span>Half price for 6 paid months</span>
                  </div>
                </div>
                <button type="button" className={styles.btnDark} onClick={() => scrollTo("holiday-plans")}>
                  Unwrap your offer
                </button>
              </div>
            </div>
          </div>
          <svg className={styles.heroWave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 C 360 10, 1080 90, 1440 20 L1440 80 L0 80 Z" fill="#fff" />
          </svg>
        </section>

        {/* Eligibility checklist */}
        <div className="container">
          <div className={styles.checklist}>
            <span className={styles.checklistBow} aria-hidden="true" />
            <ul>
              {CHECKLIST.map((c) => (
                <li key={c}>
                  <span><Check size={12} strokeWidth={3} /></span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Plans */}
        <section id="holiday-plans" className={styles.plans}>
          <Snowflake className={styles.flakeTR} />
          <Snowflake className={styles.flakeBL} />
          <div className="container position-relative">
            <p className={styles.eyebrow}><Sparkles size={14} /> Holiday plans · Bring your own phone</p>
            <h2 className={styles.h2}>
              Find the plan that fits, then
              <br className="d-none d-md-block" /> unwrap half price.
            </h2>
            <p className={styles.lead}>
              Tell us how you use your phone and we&rsquo;ll point to the best fit. Every plan shows what you pay now,
              what you pay from month 7, and your first-year total.
            </p>

            <div className={styles.picker}>
              <div className={styles.pickerUsage}>
                <p className={styles.pickerLabel} id="usage-label">1. How much do you use data away from Wi-Fi?</p>
                <div className={styles.usageGrid} role="radiogroup" aria-labelledby="usage-label">
                  {USAGE.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      role="radio"
                      aria-checked={usage === u.id}
                      className={`${styles.usageOpt} ${usage === u.id ? styles.usageActive : ""}`}
                      onClick={() => chooseUsage(u)}
                    >
                      <span className={styles.usageIcon}><u.Icon size={18} /></span>
                      <span>
                        <strong>{u.title}</strong>
                        <small>{u.sub}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className={styles.pickerLabel} id="mode-label">2. Show prices as</p>
                <div className={styles.toggle} role="radiogroup" aria-labelledby="mode-label">
                  {[
                    ["month", "Per month"],
                    ["year", "First-year total"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={priceMode === id}
                      className={priceMode === id ? styles.toggleActive : ""}
                      onClick={() => setPriceMode(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.planGrid}>
              {PLANS.map((p) => {
                const featured = p.id === bestFit;
                const half = p.price / 2;
                return (
                  <article key={p.id} className={`${styles.planCard} ${featured ? styles.planFeatured : ""}`}>
                    {featured && (
                      <span className={styles.bestFit}><Sparkles size={13} /> Best fit for you</span>
                    )}
                    <div className={styles.planImg}>
                      <img src={p.img} alt={p.alt} width="398" height="210" loading="lazy" />
                      <span className={styles.planTag}>½ price · 6 months</span>
                    </div>
                    <div className={styles.planBody}>
                      <div className={styles.planHead}>
                        <h3>{p.name}</h3>
                        <span>{p.use}</span>
                      </div>
                      <ul className={styles.chips}>
                        {p.tags.map((t) => <li key={t}>{t}</li>)}
                      </ul>

                      <div className={styles.priceBox}>
                        {priceMode === "month" ? (
                          <>
                            <span className={styles.priceLabel}>Months 1–6 · per line</span>
                            <div className={styles.priceRow}>
                              <s>{money(p.price)}</s>
                              <strong>{money(half)}</strong>
                              <span>/mo</span>
                            </div>
                            <span className={styles.priceNote}>
                              then {money(p.price)}/mo from month 7, before taxes &amp; fees
                            </span>
                          </>
                        ) : (
                          <>
                            <span className={styles.priceLabel}>First year · per line</span>
                            <div className={styles.priceRow}>
                              <s>{money(p.price * 12)}</s>
                              <strong>{money(firstYear(p.price))}</strong>
                              <span>/yr</span>
                            </div>
                            <span className={styles.priceNote}>
                              {money(half)}/mo for months 1–6, then {money(p.price)}/mo, before taxes &amp; fees
                            </span>
                          </>
                        )}
                      </div>

                      <div className={styles.monthBar} aria-hidden="true">
                        {Array.from({ length: 12 }).map((_, i) => (
                          <span key={i} className={i < 6 ? styles.monthOn : ""} />
                        ))}
                      </div>
                      <div className={styles.monthLegend}>
                        <span>Months 1–6 · half price</span>
                        <span>Month 7 on · standard</span>
                      </div>

                      <ul className={styles.features}>
                        {p.features.map((f) => (
                          <li key={f}><Check size={16} /> {f}</li>
                        ))}
                      </ul>
                      <span className={styles.savePill}>You save {money(half * 6)} over 6 months</span>

                      <button
                        type="button"
                        className={featured ? styles.btnPrimaryBlock : styles.btnOutlineBlock}
                        aria-pressed={pick === p.id}
                        onClick={() => setPick(p.id)}
                      >
                        {pick === p.id ? `${p.name} selected` : `Choose ${p.name}`}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className={styles.pickBar}>
              <span className={styles.pickIcon}><Gift size={20} /></span>
              <div className={styles.pickText}>
                <strong>Your pick: {pickedPlan.name} × {lines} {lines === 1 ? "line" : "lines"}</strong>
                <span>
                  {money(pickedPlan.price * 0.5 * lines)}/mo for months 1–6, then {money(pickedPlan.price * lines)}/mo
                  from month 7 · before taxes &amp; fees
                </span>
              </div>
              <div className={styles.pickLines}>
                <button type="button" onClick={() => setLines(Math.max(1, lines - 1))} disabled={lines <= 1} aria-label="Remove a line">
                  <Minus size={16} />
                </button>
                <span>{lines} {lines === 1 ? "line" : "lines"}</span>
                <button type="button" onClick={() => setLines(Math.min(MAX_LINES, lines + 1))} disabled={lines >= MAX_LINES} aria-label="Add a line">
                  <Plus size={16} />
                </button>
              </div>
              <button type="button" className={styles.btnWhite} onClick={() => scrollTo("first-year")}>
                See my first year
              </button>
            </div>

            <p className={styles.fineprint}>
              Holiday offer applies to selected monthly plans only. &ldquo;Best fit&rdquo; is a suggestion based on your
              answer, not a usage guarantee. Premium data and hotspot amounts as published in the plan snapshot; speeds may
              be reduced after premium data is used. Prices are per line, before taxes and fees, which are shown before you
              pay. This offer doesn&rsquo;t include a device. <Link href="/shop-phones">Shop phones</Link>.
            </p>
          </div>
        </section>

        {/* First-year calculator */}
        <section id="first-year" className={styles.calc}>
          <div className={`container ${styles.calcInner}`}>
            <div className={styles.calcCopy}>
              <p className={styles.eyebrowPlain}>See your first year</p>
              <h2 className={styles.h2}>Work out what you&rsquo;ll<br className="d-none d-md-block" /> really pay.</h2>
              <p className={styles.lead}>
                Choose a plan and how many lines. We show months 1–6, months 7–12 and your full first year, so the saving
                is never the only number you see.
              </p>

              <div className={styles.calcRow}>
                <span className={styles.calcLabel} id="calc-plan">Plan</span>
                <div className={styles.planPills} role="radiogroup" aria-labelledby="calc-plan">
                  {PLANS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={pick === p.id}
                      className={pick === p.id ? styles.pillActive : ""}
                      onClick={() => setPick(p.id)}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.calcRowInline}>
                <span className={styles.calcLabel}>Lines</span>
                <Stepper value={lines} onChange={setLines} />
                <label className={styles.checkbox}>
                  <input type="checkbox" checked={withTax} onChange={(e) => setWithTax(e.target.checked)} />
                  <span>Include a sample taxes &amp; fees estimate</span>
                </label>
              </div>

              <p className={styles.calcNote}>
                Each new line gets the offer once. The sample estimate is for illustration only; your exact taxes and fees
                depend on where you live and are shown at checkout before you pay.
              </p>
            </div>

            <div className={styles.calcCard}>
              <div className={styles.calcCardHead}>
                <h3>{pickedPlan.name} · {lines} {lines === 1 ? "line" : "lines"}</h3>
                <span>{withTax ? `Incl. sample ${SAMPLE_TAX_RATE * 100}% taxes & fees` : "Before taxes & fees"}</span>
              </div>
              <div
                className={styles.chart}
                role="img"
                aria-label={`Months 1 to 6 at ${money(calc.half)} per month, months 7 to 12 at ${money(calc.full)} per month`}
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={styles.chartCol}>
                    <span
                      className={i < 6 ? styles.barHoliday : styles.barStandard}
                      style={{ height: i < 6 ? "50%" : "100%" }}
                      title={money(i < 6 ? calc.half : calc.full)}
                    />
                    <small>M{i + 1}</small>
                  </div>
                ))}
              </div>
              <div className={styles.legend}>
                <span><i className={styles.dotHoliday} /> Holiday price</span>
                <span><i className={styles.dotStandard} /> Standard price</span>
              </div>
              <div className={styles.tiles}>
                <div className={styles.tilePink}>
                  <span>Months 1–6</span>
                  <strong>{money(calc.first6)}</strong>
                </div>
                <div className={styles.tileLight}>
                  <span>Months 7–12</span>
                  <strong>{money(calc.last6)}</strong>
                </div>
                <div className={styles.tileDark}>
                  <span>First year</span>
                  <strong>{money(calc.year)}</strong>
                </div>
                <div className={styles.tileGreen}>
                  <span>You save</span>
                  <strong>{money(calc.save)}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gift ideas */}
        <section className={styles.gifts}>
          <StringLights />
          <div className="container">
            <p className={styles.eyebrow}><Sparkles size={14} /> Made for the holidays</p>
            <h2 className={styles.h2}>Gift a line, bring the family,<br className="d-none d-md-block" /> or make the switch.</h2>
            <div className={styles.giftGrid}>
              {GIFTS.map((g) => (
                <article key={g.title} className={styles.giftItem}>
                  <div className={styles.giftImg}>
                    <img src={g.img} alt={g.alt} width="398" height="210" loading="lazy" />
                    <span className={styles.giftTag}>{g.tag}</span>
                    <span className={styles.giftRibbon} aria-hidden="true" />
                  </div>
                  <div className={styles.giftBody}>
                    <h3>{g.title}</h3>
                    <p>{g.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How to claim */}
        <section className={styles.steps}>
          <StringLights dark />
          <div className="container">
            <p className={styles.eyebrowGold}><Sparkles size={14} /> How to claim</p>
            <h2 className={`${styles.h2} text-white`}>Four steps to your holiday price.</h2>
            <ol className={styles.stepGrid}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={styles.stepCard}>
                  <span className={styles.stepBall}>{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.href.startsWith("#") ? (
                    <a href={s.href}>{s.link} →</a>
                  ) : (
                    <Link href={s.href}>{s.link} →</Link>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Community */}
        <section className={styles.community}>
          <div className={`container ${styles.communityInner}`}>
            <div className={styles.collage}>
              <div className={styles.collageTall}>
                <img
                  src={`${IMG}/community-video-call-tree.webp`}
                  alt="A woman on a video call by a Christmas tree"
                  width="321"
                  height="414"
                  loading="lazy"
                />
                <span className={styles.playlistChip}>
                  <span><Music size={14} /></span> Your holiday playlist, everywhere
                </span>
              </div>
              <img
                src={`${IMG}/community-woman-cat.webp`}
                alt="A woman lying on the rug with her cat, looking at her phone"
                width="268"
                height="200"
                loading="lazy"
              />
              <img
                src={`${IMG}/community-live-music.webp`}
                alt="Someone filming a live band on their phone"
                width="268"
                height="200"
                loading="lazy"
              />
            </div>
            <div className={styles.communityCopy}>
              <p className={styles.eyebrow}><Sparkles size={14} /> The Animal &amp; Music Loving Network.™</p>
              <h2 className={styles.h2}>Stay close to the people, pets and playlists you love this Christmas.</h2>
              <p className={styles.lead}>
                Holiday video calls with family, the pet cam while you&rsquo;re away, the playlist for the drive home. Bring
                your phone, keep what matters, and pay half for your first 6 months on a selected plan.
              </p>
              <Link href="/explore-community" className={styles.textLink}>Explore our community →</Link>
            </div>
          </div>
        </section>

        {/* Calendar */}
        <section className={styles.calendar}>
          <Snowflake className={styles.flakeCal} />
          <div className="container position-relative">
            <p className={styles.eyebrow}><Sparkles size={14} /> The holiday calendar</p>
            <h2 className={styles.h2}>When the holiday offer runs</h2>
            <div className={styles.calGrid}>
              {CALENDAR.map((c) => {
                const status = phaseStatus(c);
                return (
                  <div key={c.id} className={`${styles.calCard} ${status === "now" ? styles.calActive : ""}`}>
                    <span className={styles.calIcon} aria-hidden="true">
                      {c.icon === "tree" && "🎄"}
                      {c.icon === "burst" && <Sparkles size={26} color="#F5A623" />}
                      {c.icon === "timer" && <Timer size={26} color="#E0115F" />}
                    </span>
                    <div>
                      <span className={styles.calDate}>{c.date}</span>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                      {status === "now" && <span className={styles.calNow}>Happening now</span>}
                      {status === "soon" && <span className={styles.calSoon}>Starts Dec 12</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.faq} id="offer-faq">
          <Snowflake className={styles.flakeFaqL} />
          <Snowflake className={styles.flakeFaqR} />
          <div className="container position-relative">
            <h2 className={`${styles.h2} text-center`}>Holiday offer questions</h2>
            <div className={styles.faqList}>
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className={styles.faqItem}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      <span>{f.q}</span>
                      <span className={`${styles.faqIcon} ${open ? styles.faqIconOpen : ""}`}>
                        <Plus size={14} strokeWidth={3} />
                      </span>
                    </button>
                    <div id={`faq-a-${i}`} className={styles.faqAnswer} hidden={!open}>
                      {f.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className={styles.ctaWrap}>
          <div className="container">
            <div className={styles.cta}>
              <div className={styles.ctaCopy}>
                <p className={styles.eyebrowGold}><Sparkles size={14} /> Merry Christmas from Zoiko</p>
                <h2 className={`${styles.h2} text-white`}>Give yourself the gift of half price.</h2>
                <p>
                  50% off your first 6 paid months on selected bring-your-own-phone plans. Ends January 10, 2027.
                </p>
                <div className={styles.heroBtns}>
                  <a href="#holiday-plans" className={styles.btnPrimary}>See holiday plans</a>
                  <Link href="/terms-and-conditions" className={styles.btnGhostLight}>Read the terms</Link>
                </div>
                <span className={styles.ctaGifts} aria-hidden="true">
                  <span className={styles.ctaGiftPink} />
                  <span className={styles.ctaGiftWhite} />
                </span>
              </div>
              <div className={styles.ctaImg}>
                <img
                  src={`${IMG}/cta-friends-christmas.webp`}
                  alt="Three friends in festive headbands taking a selfie at a Christmas party"
                  width="596"
                  height="413"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
