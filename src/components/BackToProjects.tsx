"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function BackToProjects() {
  const { t } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href="/#projects"
        className="group mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-foreground"
      >
        <ArrowLeft
          size={16}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        {t.projectPage.back}
      </Link>
    </motion.div>
  );
}
