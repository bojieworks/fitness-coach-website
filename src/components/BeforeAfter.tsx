'use client'
import { motion } from "motion/react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const transformations = [
  {
    name: "張先生",
    age: 32,
    duration: "12週",
    stats: { weight: "-12kg", bodyFat: "-8%", muscle: "+3kg" },
    before: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800",
    after: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
    story: "從久坐的工程師到擁有精實體態，訓練改變了我的生活品質和自信心"
  },
  {
    name: "李小姐",
    age: 28,
    duration: "10週",
    stats: { weight: "-8kg", bodyFat: "-6%", muscle: "+2kg" },
    before: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800",
    after: "https://images.unsplash.com/photo-1550345332-09e3ac987658?q=80&w=800",
    story: "產後恢復體態的過程充滿挑戰，但在教練的指導下，我找回了更好的自己"
  },
  {
    name: "王先生",
    age: 35,
    duration: "16週",
    stats: { weight: "-15kg", bodyFat: "-10%", muscle: "+4kg" },
    before: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800",
    after: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800",
    story: "40歲前的最後一搏，成功減重並且維持至今，這是最值得的投資"
  }
];

export function Transformations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const current = transformations[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % transformations.length);
    setSliderPosition(50);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + transformations.length) % transformations.length);
    setSliderPosition(50);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="transformations-section" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            真實學員成果
          </h2>
          <p className="text-xl text-gray-400">
            他們做到了，你也可以
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="max-h-[500px] w-full relative aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-900">
              <img
                src={current.before}
                alt="Before"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <img
                src={current.after}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                }}
              />

              <div
                className="absolute top-0 bottom-0 w-1 bg-white z-10 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <ChevronLeft className="w-4 h-4 text-black absolute -left-1" />
                  <ChevronRight className="w-4 h-4 text-black absolute -right-1" />
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />

              <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full pointer-events-none">
                <span className="text-white font-medium">Before</span>
              </div>
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full pointer-events-none">
                <span className="text-black font-medium">After</span>
              </div>
            </div>

            <div className="flex gap-4 justify-center mt-8">
              <button
                onClick={handlePrev}
                className="w-12 h-12 bg-zinc-900 hover:bg-zinc-800 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 bg-zinc-900 hover:bg-zinc-800 rounded-full flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">
                {current.name}
              </h3>
              <p className="text-xl text-gray-400">
                {current.age}歲 · {current.duration}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-zinc-900 py-6 px-3 md:p-6 rounded-2xl border border-zinc-800">
                <div className="text-2xl md:text-3xl font-bold text-green-400 mb-2">
                  {current.stats.weight}
                </div>
                <div className="text-gray-400">體重</div>
              </div>
              <div className="bg-zinc-900 py-6 px-3 md:p-6 rounded-2xl border border-zinc-800">
                <div className="text-2xl md:text-3xl font-bold text-green-400 mb-2">
                  {current.stats.bodyFat}
                </div>
                <div className="text-gray-400">體脂</div>
              </div>
              <div className="bg-zinc-900 py-6 px-3 md:p-6 rounded-2xl border border-zinc-800">
                <div className="text-2xl md:text-3xl font-bold text-green-400 mb-2">
                  {current.stats.muscle}
                </div>
                <div className="text-gray-400">肌肉</div>
              </div>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed italic">
              "{current.story}"
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
