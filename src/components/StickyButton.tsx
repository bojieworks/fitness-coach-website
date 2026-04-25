'use client'
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

export function StickyButton() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [100, 200], [0, 1]);
  const y = useTransform(scrollY, [100, 200], [100, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="fixed bottom-8 right-8 z-50 hidden md:block"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          document.querySelector('#booking-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-2xl hover:bg-gray-100 transition-colors"
      >
        立即預約
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}
