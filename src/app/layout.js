import Script from "next/script";

import "../tailwind.css";
import "../spacing.css";
import "../services-premium.css";

import GlobalLayout from "@/components/GlobalLayout";

import CookieConsent from "@/components/CookieConsent";
import AnalyticsEventTracker from "@/components/AnalyticsEventTracker";


export const metadata = {
  metadataBase: new URL("https://www.vgipl.com"),

  title: {
    default: "Virtual Galaxy Infotech (VGIL)",
    template: "%s | Virtual Galaxy Infotech (VGIL)",
  },

  description:
    "Explore Virtual Galaxy Infotech (VGIL) for technology solutions, digital services, and IT consulting.",

  openGraph: {
    type: "website",
    siteName: "Virtual Galaxy Infotech (VGIL)",
    title: "Virtual Galaxy Infotech (VGIL)",
    description:
      "Explore Virtual Galaxy Infotech (VGIL) for technology solutions, digital services, and IT consulting.",
    url: "/",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Virtual Galaxy Infotech (VGIL)",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Virtual Galaxy Infotech (VGIL)",
    description:
      "Explore Virtual Galaxy Infotech (VGIL) for technology solutions, digital services, and IT consulting.",
    images: ["/opengraph-image.png"],
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon.ico" />

        <link rel="stylesheet" href="/assets/fonts/fonts.css" />
        <link rel="stylesheet" href="/assets/icon/icomoon/style.css" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        {/* <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" /> */}
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/css/slick.css" />
        <link rel="stylesheet" href="/assets/css/slick.theme.css" />
        <link rel="stylesheet" href="/assets/css/styles.css" />
      </head>

      <body className="counter-scroll">
        <GlobalLayout>
          {children}
        </GlobalLayout>

        <CookieConsent />
        <AnalyticsEventTracker />

        {/* jQuery */}
        <Script
          src="/assets/js/jquery.min.js"
          strategy="afterInteractive"
        />

        {/* Bootstrap */}
        <Script
          src="/assets/js/bootstrap.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/slick.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/countto.js"
          strategy="afterInteractive"
        />


        <Script
          src="/assets/js/ScrollSmooth.js"
          strategy="afterInteractive"
        />

        {/* GSAP */}
        <Script
          src="/assets/js/gsap.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/ScrollToPlugin.min.js"
          strategy="afterInteractive"
        />

        {/* Website animations / main logic */}
        <Script
          src="/assets/js/gsapAnimation.js"
          strategy="afterInteractive"
        />

        <Script
          src="/assets/js/main.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}