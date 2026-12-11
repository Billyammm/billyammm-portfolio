"use client";

import { MotionConfig } from "framer-motion";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { BuildBanner, PerformanceBanner } from "@/components/KineticBanners";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <BuildBanner />
        <Services />
        <Projects />
        <Certifications />
        <PerformanceBanner />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
