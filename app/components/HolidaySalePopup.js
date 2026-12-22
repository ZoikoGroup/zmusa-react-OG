"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./HolidaySalePopup.module.css";

// Holiday Sale 2026: offer ends Jan 10, 2027, 11:59 PM Eastern.
const OFFER_END = new Date("2027-01-10T23:59:00-05:00").getTime();
const OPEN_DELAY_MS = 1200;
const SALE_URL = "/holiday-sale-2026";

const SNOW = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  size: 3 + (i % 3) * 2,
  dur: 6 + (i % 5),
  delay: -((i * 3) % 9),
}));

function getTimeLeft() {
  const diff = Math.max(0, OFFER_END - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hrs: Math.floor((diff / 3600000) % 24),
    min: Math.floor((diff / 60000) % 60),
    sec: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Shown on every homepage visit: no localStorage/sessionStorage/cookie is
 * used, so closing it only hides it until the next visit or refresh.
 */
export default function HolidaySalePopup() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState(null);
  const closeBtnRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    router.prefetch(SALE_URL);
  }, [router]);

  useEffect(() => {
    if (Date.now() > OFFER_END) return;
    const t = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);

    // Lock background scroll while the popup is open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus({ preventScroll: true });

    return () => {
      clearInterval(id);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);

  // Start navigation via the router *before* closing. Closing unmounts the
  // <Link>, and Next's Link dispatches its navigation in a transition after
  // onClick, so unmounting it first can drop the navigation.
  const goToSale = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    router.push(SALE_URL);
    close();
  };
  const units = time
    ? [
        ["Days", time.days],
        ["Hrs", time.hrs],
        ["Min", time.min],
        ["Sec", time.sec],
      ]
    : [];

  return (
    <div className={styles.overlay} onClick={close} role="presentation">
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.snow} aria-hidden="true">
          {SNOW.map((s, i) => (
            <i
              key={i}
              style={{
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          className={styles.close}
          onClick={close}
          aria-label="Close holiday sale popup"
        >
          ×
        </button>

        <Link
          href={SALE_URL}
          className={styles.imageSide}
          onClick={goToSale}
          tabIndex={-1}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/holiday-sale-2026/hero-woman-bulldog-skyline.webp"
            alt=""
          />
        </Link>

        <div className={styles.content}>
          <span className={styles.badge}>🎁 HOLIDAY SALE 2026</span>
          <h2 id="holiday-popup-title" className={styles.title}>
            Unwrap <span>50% off</span> your first 6 months.
          </h2>
          <p className={styles.text}>
            Bring your own phone to a selected monthly plan and pay half price for your
            first 6 paid months.
          </p>

          <div className={styles.liveLabel}>OFFER ENDS IN</div>
          <div className={styles.timer}>
            {units.map(([label, val]) => (
              <div key={label} className={styles.unit}>
                <b>{String(val).padStart(2, "0")}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <Link href={SALE_URL} className={styles.cta} onClick={goToSale}>
            Shop the Holiday Sale →
          </Link>
          <button type="button" className={styles.later} onClick={close}>
            Maybe later
          </button>

          <p className={styles.fine}>
            New customers, selected bring-your-own-phone plans. Standard price from month 7.
            Taxes &amp; fees extra. Ends January 10, 2027.
          </p>
        </div>
      </div>
    </div>
  );
}
