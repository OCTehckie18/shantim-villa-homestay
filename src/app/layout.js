import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata = {
  title: "Shantim Villa Homestay — Relax • Unwind • Feel at Home",
  description:
    "Fully furnished 4BHK AC homestay in Joymati Nagar, Pandu, Guwahati. 3 bathrooms, 7 beds, accommodating up to 8 guests. ₹8,000/day with 10% discount on multi-night stays. Free WiFi, parking, kitchen access.",
  keywords:
    "Shantim Villa, homestay, Guwahati, Pandu, 4BHK, fully furnished, AC, family stay, Kamakhya, Assam",
  openGraph: {
    title: "Shantim Villa Homestay — Your Peaceful Homestay in Guwahati",
    description:
      "Fully furnished 4BHK AC homestay in Pandu, Guwahati. Up to 8 guests. ₹8,000/day.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
