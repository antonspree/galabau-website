"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";

type StatCardProps = {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
};

export function StatCard({
  icon,
  value,
  suffix = "",
  label,
  decimals = 0,
}: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    decimals ? latest.toFixed(decimals) : Math.round(latest).toString(),
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.6, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, count, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45 }}
      className="flex flex-col items-center gap-2 rounded-xl border border-border/70 bg-card p-6 text-center shadow-sm"
    >
      <div className="text-2xl" aria-hidden>
        {icon}
      </div>
      <div className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}
