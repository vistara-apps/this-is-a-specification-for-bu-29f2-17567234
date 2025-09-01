import "@coinbase/onchainkit/styles.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "GigLocal",
  description: "Your community's on-demand talent marketplace",
  other: {
    "fc:frame": JSON.stringify({
      version: "next",
      imageUrl: "/hero-image.png",
      button: {
        title: "Launch GigLocal",
        action: {
          type: "launch_frame",
          name: "GigLocal",
          url: process.env.NEXT_PUBLIC_URL,
          splashImageUrl: "/splash-image.png",
          splashBackgroundColor: "#f1f5f9",
        },
      },
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
