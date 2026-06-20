import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "BilioBite — The Digital Marketing Agency That Delivers Higher ROI",
  description:
    "Choose success with our digital marketing agency, dedicated to delivering Higher ROI that propels your business to new heights.",
  keywords: "digital marketing, SEO, ROI, marketing agency, BilioBite",
  openGraph: {
    title: "BilioBite — Digital Marketing Agency",
    description: "The Digital Marketing Agency That Delivers Higher ROI",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
