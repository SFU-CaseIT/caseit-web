import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "@/styles/globals.css";

const din = localFont({
  src: [
    { path: "../public/fonts/D-DIN.woff2", weight: "400", style: "normal" },
    {
      path: "../public/fonts/DINCond-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/D-DIN-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-din",
  display: "swap",
});

const dinText = localFont({
  src: "../public/fonts/DIN.woff2",
  variable: "--font-din-text",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CaseIT",
    template: "%s | CaseIT",
  },
  description:
    "CaseIT is an international management information systems case competition that brings university teams to Vancouver.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CaseIT Exec",
  },
  icons: {
    icon: [
      { url: "/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/pwa/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/pwa/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <head>
        <link rel="icon" href="/imgs/favicon-32x32.png" sizes="32x32" />
        {/* Adobe Fonts kit: ff-din-paneuropean + ff-din-paneuropean-cond (400/700) */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/okq3mle.css" />
        <Script id="capture-install-prompt" strategy="beforeInteractive">
          {`window.addEventListener("beforeinstallprompt", function (event) {
            event.preventDefault();
            window.caseitInstallPrompt = event;
            window.dispatchEvent(new Event("caseit-install-change"));
          });
          window.addEventListener("appinstalled", function () {
            window.caseitInstallPrompt = null;
            window.caseitAppInstalled = true;
            window.dispatchEvent(new Event("caseit-install-change"));
          });`}
        </Script>
      </head>
      <body className={`${din.variable} ${dinText.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
