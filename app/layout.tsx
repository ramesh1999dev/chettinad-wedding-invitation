import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karthikeyan & Aishwarya | Wedding Invitation",
  description:
    "Join Karthikeyan and Aishwarya at Aayiram Jannal Veedu, a Chettinad heritage mansion, on Monday, 23 August 2027.",
  icons: {
    icon: "/heritage-doors.png",
  },
  openGraph: {
    title: "Karthikeyan & Aishwarya | Wedding Invitation",
    description:
      "Two families · One beautiful journey. Join us in Kanadukathan on 23 August 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#26140d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
