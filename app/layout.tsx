import type { Metadata } from "next";
import { Geist, Geist_Mono, Merienda, Unbounded } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar/Navbar";
import "./globals.css";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import AboutPage from "./Components/AboutPage";
import MarqueeSlider from "./Components/MarqueeSlider";
import TestimonialsSection from "./Components/TestimonialsSection";
import ContactSection from "./Components/ContactSection";
import BlogSection from "./Components/BlogSection";
import Footer from "./Footer/Footer";
import WorkProcess from "./Components/WorkProcess";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap"
});
const merienda = Merienda({
  variable: "--font-merienda",
  subsets: ["latin"],
  display: "swap"
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Antlinc Website",
  description: "Building smart digital solutions for a connected world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} ${merienda.variable}`}
      >
        <Navbar assets={{
          close_icon: ""
        }}/>
        <Hero />
        <AboutPage />
        <WorkProcess />
        <Services/>
        <MarqueeSlider />
        <TestimonialsSection />
        <ContactSection />
        <BlogSection/>
        <Footer />
        {children}
      </body>
    </html>
  );
}
