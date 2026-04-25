'use client'
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070"
          alt="訓練"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            準備好開始改變了嗎？
          </h2>
          <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
            不要再等待完美的時機<br />
            現在就是最好的開始
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.querySelector('#booking-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-black px-12 py-6 rounded-full font-bold text-xl flex items-center justify-center gap-4 mx-auto hover:bg-gray-100 transition-colors shadow-2xl"
          >
            立即開始你的蛻變
            <ArrowRight className="w-6 h-6" />
          </motion.button>

          <p className="text-gray-400 mt-8">
            首次諮詢完全免費 · 無隱藏費用 · 隨時可以取消
          </p>
        </motion.div>
      </div>
    </section>
  );
}
