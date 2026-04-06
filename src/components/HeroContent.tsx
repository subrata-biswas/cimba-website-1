"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BLUE = "#0770E3";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function HeroContent() {
  return (
    <div className="flex flex-col justify-center max-w-[440px]">
      {/* Badge */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.5, ease: "easeOut", delay: 0 }}
        className="inline-flex items-center gap-1.5 bg-[#EDF6FF] text-primary px-3 py-1 rounded-full text-[12px] font-semibold w-fit mb-6 tracking-[0.01em]"
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-primary"
        />
        Agentic Command Center
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="text-[48px] sm:text-[52px] lg:text-[56px] font-black leading-[1.08] text-[#0A1628] -tracking-[0.03em] mb-5"
      >
        Less asking,<br />
        more doing
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="text-base sm:text-[17px] text-[#4B5563] leading-[1.65] mb-8 max-w-[400px]"
      >
        Cimba is the agentic command center for finance and business ops that
        proactively delivers consistent, auditable, trusted outcomes.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        variants={fadeUp}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        className="flex flex-wrap gap-3"
      >
        <Link
          href="/demo"
          className="hero-cta-primary inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-[10px] text-[14px] font-semibold no-underline transition-all duration-150"
        >
          See a Demo
        </Link>
        <Link
          href="/product#how-it-works"
          className="hero-cta-secondary inline-flex items-center justify-center bg-white text-[#374151] px-6 py-3 rounded-[10px] text-[14px] font-semibold no-underline border-[1.5px] border-[#D1D5DB] transition-all duration-150"
        >
          How It Works
        </Link>
      </motion.div>
    </div>
  );
}
