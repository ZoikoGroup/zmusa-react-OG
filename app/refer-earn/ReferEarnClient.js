"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./ReferEarn.module.css";

const IMG = "/img/refer-earn";

const HIGHLIGHTS = [
  {
    icon: `${IMG}/icon-highlight-credit.svg`,
    text: "£20 account credit each",
    wideGap: false,
  },
  {
    icon: `${IMG}/icon-highlight-share.svg`,
    text: "Simple to share",
    wideGap: false,
  },
  {
    icon: `${IMG}/icon-highlight-track.svg`,
    text: "Track your referrals",
    wideGap: false,
  },
  {
    icon: `${IMG}/icon-highlight-applied.svg`,
    text: "Credit applied to your\naccount",
    wideGap: true,
  },
  {
    icon: `${IMG}/icon-highlight-secure.svg`,
    text: "Secure & fair",
    wideGap: false,
  },
];

const LINK_BULLETS = [
  "Get a link that’s unique to your account",
  "Share it by WhatsApp, email, text or QR code",
  "Track each referral in MyZoiko",
];

const DASHBOARD_KPIS = [
  {
    icon: `${IMG}/icon-kpi-registered.svg`,
    label: "Registered referrals",
    key: "registered",
  },
  {
    icon: `${IMG}/icon-kpi-pending.svg`,
    label: "Pending reward",
    key: "pending",
  },
  {
    icon: `${IMG}/icon-kpi-credited.svg`,
    label: "Rewards credited",
    key: "credited",
  },
  {
    icon: `${IMG}/icon-kpi-available.svg`,
    label: "Available credit",
    key: "available",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    icon: `${IMG}/icon-step-share-link.svg`,
    title: "Share your link",
    desc: "Send your unique link to someone who’d like to hear about Zoiko.",
  },
  {
    step: 2,
    icon: `${IMG}/icon-step-join-zoiko.svg`,
    title: "They join Zoiko",
    desc: "They use your link and activate an eligible plan.",
  },
  {
    step: 3,
    icon: `${IMG}/icon-step-get-credit.svg`,
    title: "You could both get £20",
    desc: "Once all conditions are met, each eligible account receives the credit.",
  },
];

const JOURNEY_STEPS = [
  { num: 1, title: "Link shared", sub: "You send your link" },
  { num: 2, title: "Registered", sub: "They sign up with it" },
  { num: 3, title: "Activated", sub: "Their plan is live" },
  { num: 4, title: "Eligibility check", sub: "We check the terms are met" },
  { num: 5, title: "Reward approved", sub: "Credit is confirmed" },
  { num: 6, title: "Credit applied", sub: "It’s on your account" },
];

const CREDIT_BULLETS = [
  "£20 account credit for you and your friend, once eligible.",
  "Added to your Zoiko Mobile account — you’ll see it in MyZoiko.",
  "Used towards your plan and eligible charges. [Eligible charges — Finance]",
  "Not a cash payment and can’t be withdrawn.",
  "Any expiry or reversal conditions are set out in the terms.",
];

const ELIGIBILITY_BULLETS = [
  "For Zoiko Mobile customers with an active account in good standing. [Referrer eligibility — Legal]",
  "Your friend must sign up using your referral link.",
  "They must activate an eligible Zoiko Mobile plan within the qualifying period. [Eligible plans and period — Product]",
  "You and your friend each receive £20 account credit once all conditions are met.",
];

const GOOD_TO_KNOW_BULLETS = [
  "How many friends you can refer is set out in the terms. [Referral limits — Product]",
  "Cancelled or returned orders may not qualify.",
  "We use checks to prevent abuse, including self-referrals and duplicate accounts.",
  "We never share your friend’s personal details with you, or yours with them.",
  "Full details are in the Refer & Earn terms.",
];

const FAQS = [
  {
    id: 0,
    question: "Who is eligible to refer a friend?",
    answer:
      "Existing Zoiko Mobile customers with an active account in good standing can refer friends who are new to Zoiko Mobile.",
  },
  {
    id: 1,
    question: "Which plans and activations qualify?",
    answer:
      "Your friend must sign up directly through your referral link and activate an eligible Zoiko Mobile plan within the qualifying period.",
  },
  {
    id: 2,
    question: "How do I get and share my referral link?",
    answer:
      "Sign in to MyZoiko to access your unique referral link, then share it with people you know via WhatsApp, email, text message, or QR code.",
  },
  {
    id: 3,
    question: "What if my friend didn’t use my link?",
    answer:
      "Referrals are tracked automatically through your unique link. If your friend signs up without using your link, the referral cannot be linked or credited.",
  },
  {
    id: 4,
    question: "How can I track a referral?",
    answer:
      "Once signed in, your My Referrals dashboard shows registered referrals, pending rewards, credited rewards, and your available credit.",
  },
  {
    id: 5,
    question: "When is credit applied, and what can it pay for?",
    answer:
      "Once eligibility checks are completed and the reward is approved, £20 account credit is applied to each eligible Zoiko Mobile account towards plans and eligible charges.",
  },
  {
    id: 6,
    question: "What happens after a cancellation or refund?",
    answer:
      "Orders that are cancelled, returned, or refunded before the qualifying period completes do not qualify for the referral credit.",
  },
  {
    id: 7,
    question: "What if my referral is marked not eligible?",
    answer:
      "A referral may be marked not eligible if the referred friend was an existing customer, did not activate an eligible plan in time, or failed verification checks.",
  },
  {
    id: 8,
    question: "Can I refer more than one friend?",
    answer:
      "Yes, you can invite multiple friends subject to the referral limits set out in the Refer & Earn terms and conditions.",
  },
  {
    id: 9,
    question: "How do I raise a reward dispute?",
    answer:
      "If you believe a qualifying referral was missed, contact our support team or chat with Zovie with your MyZoiko account details.",
  },
];

export default function ReferEarnClient() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("zoiko_token");
    if (token) {
      setIsLoggedIn(true);
      try {
        const rawUser = localStorage.getItem("user");
        const parsed = rawUser ? JSON.parse(rawUser) : null;
        const code = parsed?.referral_code || parsed?.id || "MYZOIKO";
        setReferralLink(`${window.location.origin}/register?ref=${encodeURIComponent(code)}`);
      } catch {
        setReferralLink(`${window.location.origin}/register?ref=MYZOIKO`);
      }
    }
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrimaryLinkAction = () => {
    if (isLoggedIn) {
      scrollToSection("refer");
      return;
    }
    router.push("/login");
  };

  const handleCopyLink = async () => {
    if (!referralLink) return;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleOpenZovie = () => {
    if (typeof window !== "undefined" && window.Tawk_API) {
      try {
        if (typeof window.Tawk_API.showWidget === "function") {
          window.Tawk_API.showWidget();
        }
        if (typeof window.Tawk_API.maximize === "function") {
          window.Tawk_API.maximize();
          return;
        }
      } catch {
        // Fallback below if Tawk widget isn't initialized yet
      }
    }
    router.push("/support");
  };

  const toggleFaq = (id) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.pageWrapper}>
      {/* R02 · HERO */}
      <section className={styles.heroSection} aria-labelledby="re-hero-title">
        <div className={styles.heroContainer}>
          <div className={styles.heroCopy}>
            <p className={styles.heroTag}>Refer &amp; Earn</p>
            <h1 id="re-hero-title" className={styles.heroTitle}>
              Share Zoiko. You both get £20.
            </h1>
            <p className={styles.heroLead}>
              Invite a friend to join Zoiko Mobile and you could both receive{" "}
              <strong className={styles.heroLeadHighlight}>£20 account credit</strong> when they
              activate an eligible plan.
            </p>
            <div id="hero-ctas" className={styles.heroCtas}>
              <button
                type="button"
                className={styles.btnHeroPrimary}
                onClick={() => scrollToSection("refer")}
              >
                <img
                  src={`${IMG}/icon-hero-share-link.svg`}
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
                <span>Get my referral link</span>
                <img
                  src={`${IMG}/icon-chevron-right-white-18.svg`}
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className={styles.btnHeroSecondary}
                onClick={() => scrollToSection("eligibility")}
              >
                <span>View eligibility</span>
                <img
                  src={`${IMG}/icon-chevron-right-white-18.svg`}
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className={styles.heroArt}>
            <img
              src={`${IMG}/hero-friends-sharing.webp`}
              alt="Friends smiling together while sharing Zoiko Mobile"
              className={styles.heroImage}
            />
            <span className={styles.heroBubbleLeft}>
              <span className={styles.heroBubbleAmount}>£20</span>
              <span className={styles.heroBubbleLabel}>credit for you</span>
            </span>
            <span className={styles.heroBubbleRight}>
              <span className={styles.heroBubbleAmount}>£20</span>
              <span className={styles.heroBubbleLabel}>credit for your friend</span>
            </span>
          </div>
        </div>
      </section>

      {/* PROGRAMME HIGHLIGHTS */}
      <section className={styles.highlightsBar} aria-label="Programme highlights">
        <ul className={styles.highlightsList}>
          {HIGHLIGHTS.map((item, idx) => (
            <li
              key={idx}
              className={`${styles.highlightItem} ${
                item.wideGap ? styles.highlightItemWideGap : ""
              }`}
            >
              <img src={item.icon} alt="" width={24} height={24} aria-hidden="true" />
              <span className={styles.highlightText}>
                {item.text.split("\n").map((line, lineIdx) => (
                  <React.Fragment key={lineIdx}>
                    {lineIdx > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* R03/R04 · LINK + DASHBOARD */}
      <section
        className={`${styles.sectionRow} ${styles.sectionRowTop}`}
        aria-label="Referral link and dashboard"
      >
        <div className={styles.gridTwoCols}>
          {/* R03 · Your referral link */}
          <div id="refer" className={styles.card}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconCirclePink}>
                  <img
                    src={`${IMG}/icon-section-link.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 id="lk-h" className={styles.cardHeading}>
                    Your referral link
                  </h2>
                  <p className={styles.cardSubheading}>
                    Sign in to MyZoiko to get your unique referral link, share it and start earning.
                  </p>
                </div>
              </div>
            </div>

            <ul className={styles.tickList}>
              {LINK_BULLETS.map((text, idx) => (
                <li key={idx} className={styles.tickItem}>
                  <img
                    src={`${IMG}/icon-check-circle-green.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className={styles.tickIcon}
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            {isLoggedIn && referralLink ? (
              <div className={styles.referralShareBox}>
                <div className={styles.referralLinkRow}>
                  <input
                    type="text"
                    readOnly
                    value={referralLink}
                    aria-label="Your unique referral link"
                    className={styles.referralLinkInput}
                  />
                  <button type="button" onClick={handleCopyLink} className={styles.copyBtn}>
                    {copied ? "Copied!" : "Copy link"}
                  </button>
                </div>
                <div className={styles.shareChannels}>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Join Zoiko Mobile using my referral link and we could both get £20 account credit: ${referralLink}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.sharePill}
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(
                      "Share Zoiko. You both get £20"
                    )}&body=${encodeURIComponent(
                      `Invite link for Zoiko Mobile (£20 account credit when you activate an eligible plan): ${referralLink}`
                    )}`}
                    className={styles.sharePill}
                  >
                    Email
                  </a>
                  <a
                    href={`sms:?body=${encodeURIComponent(
                      `Join Zoiko Mobile with my link and we could both get £20 account credit: ${referralLink}`
                    )}`}
                    className={styles.sharePill}
                  >
                    Text
                  </a>
                </div>
              </div>
            ) : (
              <div className={styles.btnWrap}>
                <button
                  type="button"
                  className={styles.btnCardPrimary}
                  onClick={handlePrimaryLinkAction}
                >
                  <img
                    src={`${IMG}/icon-user-white.svg`}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                  <span>Sign in to get my link</span>
                  <img
                    src={`${IMG}/icon-chevron-right-white-20.svg`}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}

            <p className={styles.hintText}>
              New to Zoiko? Ask a friend who’s a customer for their link.
            </p>

            <div className={styles.noteWrap}>
              <p className={styles.noteBox}>
                <img
                  src={`${IMG}/icon-info-pink.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className={styles.noteIcon}
                  aria-hidden="true"
                />
                <span>
                  Only share your link with people you know who are happy to hear about Zoiko
                  Mobile. We never read your contacts or send messages for you.
                </span>
              </p>
            </div>
          </div>

          {/* R04 · My Referrals */}
          <div id="dash" className={styles.dashCard}>
            <div className={styles.dashHeader}>
              <img
                src={`${IMG}/icon-section-dashboard.svg`}
                alt=""
                width={30}
                height={30}
                aria-hidden="true"
              />
              <h2 id="ds-h" className={styles.dashTitle}>
                My Referrals
              </h2>
            </div>

            <div className={styles.dashBody}>
              <ul className={styles.kpiGrid}>
                {DASHBOARD_KPIS.map((kpi) => (
                  <li key={kpi.key} className={styles.kpiCard}>
                    <img
                      src={kpi.icon}
                      alt=""
                      width={28}
                      height={28}
                      className={styles.kpiIcon}
                      aria-hidden="true"
                    />
                    <span className={styles.kpiValue}>{isLoggedIn ? "0" : "—"}</span>
                    <span className={styles.kpiLabel}>{kpi.label}</span>
                  </li>
                ))}
              </ul>

              <p className={styles.hintText}>
                Sign in to see your referrals and credit. We never show figures until we know it’s
                you.
              </p>

              <div className={styles.btnWrap}>
                <Link
                  href={isLoggedIn ? "/dashboard" : "/login"}
                  className={styles.btnCardOutline}
                >
                  <img
                    src={`${IMG}/icon-user-pink.svg`}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                  <span>{isLoggedIn ? "Open MyZoiko" : "Sign in to MyZoiko"}</span>
                  <img
                    src={`${IMG}/icon-chevron-right-pink-20.svg`}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* R05/R06 · HOW IT WORKS + LIFECYCLE */}
      <section className={styles.sectionRow} aria-label="How Refer and Earn works">
        <div className={styles.gridTwoCols}>
          {/* R05 · How Refer & Earn works */}
          <div className={styles.card}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconSquareSoft}>
                  <img
                    src={`${IMG}/icon-section-how-it-works.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 id="hw-h" className={styles.cardHeading}>
                    How Refer &amp; Earn works
                  </h2>
                  <p className={styles.cardSubheading}>
                    It’s quick and easy to invite a friend.
                  </p>
                </div>
              </div>
            </div>

            <ol className={styles.howGrid}>
              {HOW_IT_WORKS_STEPS.map((item) => (
                <li key={item.step} className={styles.howStepCard}>
                  <span className={styles.stepBadge}>{item.step}</span>
                  <img
                    src={item.icon}
                    alt=""
                    width={34}
                    height={34}
                    className={styles.stepIcon}
                    aria-hidden="true"
                  />
                  <strong className={styles.stepTitle}>{item.title}</strong>
                  <span className={styles.stepDesc}>{item.desc}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* R06 · Referral journey & status */}
          <div className={styles.card}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconSquareSoft}>
                  <img
                    src={`${IMG}/icon-section-journey.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 id="jy-h" className={styles.cardHeading}>
                    Referral journey &amp; status
                  </h2>
                  <p className={styles.cardSubheading}>
                    The stages each referral goes through, from sharing to credit.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.journeyWrap}>
              <ol className={styles.journeyList}>
                {JOURNEY_STEPS.map((st) => (
                  <li key={st.num} className={styles.journeyStep}>
                    <span className={styles.journeyCircle}>{st.num}</span>
                    <strong className={styles.journeyTitle}>{st.title}</strong>
                    <small className={styles.journeySub}>{st.sub}</small>
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.noteWrap}>
              <p className={styles.noteBox}>
                <img
                  src={`${IMG}/icon-info-pink.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className={styles.noteIcon}
                  aria-hidden="true"
                />
                <span>
                  Sharing a link doesn’t mean someone has received it. Your referral history shows
                  the real status of each referral. [Reward timing — Product/Finance]
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* R07/R08 · CREDIT, ELIGIBILITY, GOOD TO KNOW */}
      <section className={styles.sectionRow} aria-label="Account credit, eligibility and terms">
        <div className={styles.gridThreeCols}>
          {/* Card 1 · Your £20 account credit */}
          <div className={styles.card}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconSquareSoft}>
                  <img
                    src={`${IMG}/icon-section-credit.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 className={styles.cardHeading}>Your £20 account credit</h2>
                </div>
              </div>
            </div>

            <div className={styles.creditBody}>
              <ul className={`${styles.tickList} ${styles.creditList}`}>
                {CREDIT_BULLETS.map((text, idx) => (
                  <li key={idx} className={styles.tickItem}>
                    <img
                      src={`${IMG}/icon-check-circle-green.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={styles.tickIcon}
                      aria-hidden="true"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <span className={styles.creditPhoneWrap} aria-hidden="true">
                <img
                  src={`${IMG}/illustration-zoiko-credit-phone.svg`}
                  alt=""
                  width={200}
                  height={290}
                  className={styles.creditPhoneImg}
                />
              </span>
            </div>
          </div>

          {/* Card 2 · Eligibility at a glance */}
          <div id="eligibility" className={`${styles.card} ${styles.eligibilityCard}`}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconSquareSoft}>
                  <img
                    src={`${IMG}/icon-section-eligibility.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 className={styles.cardHeading}>Eligibility at a glance</h2>
                </div>
              </div>
            </div>

            <ul className={`${styles.tickList} ${styles.eligibilityList}`}>
              {ELIGIBILITY_BULLETS.map((text, idx) => (
                <li key={idx} className={styles.tickItem}>
                  <img
                    src={`${IMG}/icon-check-circle-green.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className={styles.tickIcon}
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className={styles.btnWrap}>
              <Link
                href="/terms-and-conditions"
                className={`${styles.btnCardOutline} ${styles.btnCardOutlineCompact}`}
              >
                <img
                  src={`${IMG}/icon-btn-terms-left.svg`}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span>
                  View full eligibility and
                  <br />
                  terms
                </span>
                <img
                  src={`${IMG}/icon-chevron-right-pink-20.svg`}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Card 3 · Good to know */}
          <div className={styles.card}>
            <div className={styles.cardHeaderWrap}>
              <div className={styles.cardHeader}>
                <span className={styles.iconSquareSoft}>
                  <img
                    src={`${IMG}/icon-section-good-to-know.svg`}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h2 className={styles.cardHeading}>Good to know</h2>
                </div>
              </div>
            </div>

            <ul className={styles.tickList}>
              {GOOD_TO_KNOW_BULLETS.map((text, idx) => (
                <li key={idx} className={styles.tickItem}>
                  <img
                    src={`${IMG}/icon-check-circle-green.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className={styles.tickIcon}
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* R09 · FAQs */}
      <section className={styles.faqSection} aria-labelledby="fq-h">
        <div className={styles.faqCard}>
          <div className={styles.cardHeader}>
            <span className={styles.iconSquareSoft}>
              <img
                src={`${IMG}/icon-section-faq.svg`}
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
              />
            </span>
            <div>
              <h2 id="fq-h" className={styles.cardHeading}>
                Refer &amp; Earn questions
              </h2>
              <p className={styles.cardSubheading}>
                Answers to common questions about the programme.
              </p>
            </div>
          </div>

          <div id="faq" className={styles.faqGrid}>
            {FAQS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
                >
                  <button
                    id={`fb-${item.id}`}
                    type="button"
                    className={styles.faqButton}
                    aria-expanded={isOpen}
                    aria-controls={`fp-${item.id}`}
                    onClick={() => toggleFaq(item.id)}
                  >
                    <span>{item.question}</span>
                    <img
                      src={`${IMG}/icon-faq-chevron.svg`}
                      alt=""
                      width={18}
                      height={18}
                      className={`${styles.faqChevron} ${
                        isOpen ? styles.faqChevronOpen : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`fp-${item.id}`} className={styles.faqAnswer}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* R09 · ZOVIE STRIP */}
      <section className={styles.zovieSection} aria-labelledby="zv-h">
        <div className={styles.zovieCard}>
          <img
            src={`${IMG}/icon-zovie-bot.svg`}
            alt="Zovie virtual assistant"
            width={64}
            height={64}
            className={styles.zovieBot}
          />
          <h2 id="zv-h" className={styles.zovieHeading}>
            Chat with Zovie
          </h2>
          <p className={styles.zovieCopy}>
            Got a question about Refer &amp; Earn? Zovie, our virtual assistant, can explain how
            the programme works. For anything about your account, ask to speak to our team.
          </p>
          <div className={styles.zovieActions}>
            <button type="button" className={styles.btnZoviePrimary} onClick={handleOpenZovie}>
              <img
                src={`${IMG}/icon-btn-zovie-left.svg`}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>Chat with Zovie</span>
              <img
                src={`${IMG}/icon-chevron-right-white-16.svg`}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </button>

            <Link href="/support" className={styles.btnZovieSecondary}>
              <img
                src={`${IMG}/icon-btn-support-left.svg`}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>Contact support</span>
              <img
                src={`${IMG}/icon-chevron-right-pink-16.svg`}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
