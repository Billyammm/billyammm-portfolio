"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Backdrop from "./Backdrop";
import ContactWidget from "./ContactWidget";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Preloader from "./Preloader";

/** Chrome shared by every page. It stays mounted across client-side navigation. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <Preloader />
      <Navbar />
      {children}
      <Footer />
      <ContactWidget />
    </MotionConfig>
  );
}
