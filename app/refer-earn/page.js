import { Figtree } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ReferEarnClient from "./ReferEarnClient";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://zoikomobile.com"),
  title: "Refer & Earn | Share Zoiko. You both get £20 | Zoiko Mobile",
  description:
    "Invite a friend to join Zoiko Mobile and you could both receive £20 account credit when they activate an eligible plan.",
  alternates: {
    canonical: "https://zoikomobile.com/refer-earn",
  },
  openGraph: {
    title: "Refer & Earn | Share Zoiko. You both get £20 | Zoiko Mobile",
    description:
      "Invite a friend to join Zoiko Mobile and you could both receive £20 account credit when they activate an eligible plan.",
    url: "https://zoikomobile.com/refer-earn",
    images: ["/img/refer-earn/hero-friends-sharing.webp"],
  },
};

export default function ReferEarnPage() {
  return (
    <>
      <Header />
      <main id="main" className={`${figtree.variable} ${figtree.className}`}>
        <ReferEarnClient />
      </main>
      <Footer />
    </>
  );
}
