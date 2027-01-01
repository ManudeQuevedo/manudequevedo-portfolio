"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import { LogoMark } from "./LogoMark";

interface MQLogoProps {
  variant?: "color" | "white" | "mono";
  size?: number;
  className?: string;
}

// MQLogo is the animated brand mark used by the legacy chrome (navigation, transitions and footer), which is always dark.
export const MQLogo = memo(({ variant = "color", size = 32, className = "" }: MQLogoProps) => (
  <motion.span
    className={`inline-block ${className}`}
    style={{ color: variant === "mono" ? "#333333" : "#fafafa" }}
    initial="initial"
    animate="animate"
    whileHover="hover"
    variants={{
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.1 } },
      hover: { opacity: 0.8, transition: { duration: 0.3, ease: "easeInOut" } },
    }}>
    <LogoMark size={size} className="block" />
  </motion.span>
));

MQLogo.displayName = "MQLogo";
