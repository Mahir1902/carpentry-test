"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const variantClasses = {
    primary:
      "bg-[#1B5C8A] text-white font-semibold hover:bg-[#134872] shadow-[0_0_30px_rgba(27,92,138,0.25)] hover:shadow-[0_0_40px_rgba(27,92,138,0.4)]",
    secondary:
      "bg-transparent text-[#0D2D45] border border-[#D0DDE8] font-medium hover:border-[#1B5C8A] hover:text-[#1B5C8A]",
    outline:
      "bg-transparent text-[#1B5C8A] border border-[#1B5C8A] font-semibold hover:bg-[#1B5C8A] hover:text-white",
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-sm tracking-wide transition-all duration-300 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  // MAJ-04: use motion.button directly — no nested motion.span inside <button>
  if (href) {
    return (
      <Link href={href}>
        <motion.span
          className={baseClasses}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={baseClasses}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
