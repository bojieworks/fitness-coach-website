'use client'
import { motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "我完全沒有運動經驗，也適合嗎？",
    answer: "非常適合！超過60%的學員在開始時都是零基礎。我會根據你目前的體能狀況設計專屬課程，從最基礎的動作開始教起，循序漸進地提升。重點不是你現在的起點，而是你願意開始改變的決心。"
  },
  {
    question: "多久能看到明顯的效果？",
    answer: "一般來說，4-6週就能感受到體能的提升和精神狀態的改善。8-12週會看到明顯的體態變化。但每個人的身體條件和目標不同，我會在第一次諮詢時根據你的狀況給予更精準的時間規劃。重要的是保持穩定訓練和配合飲食建議。"
  },
  {
    question: "一週需要訓練幾次？",
    answer: "建議每週訓練3-4次，每次60-90分鐘。如果你時間有限，我們也可以調整為每週2-3次，搭配居家訓練菜單。訓練頻率會根據你的目標、恢復能力和時間安排來客製化調整。"
  },
  {
    question: "是否需要嚴格節食或吃水煮餐？",
    answer: "完全不需要！我提倡的是「可持續的飲食習慣」，而非極端節食。我會教你如何選擇食物、控制份量，甚至如何聰明地外食。你依然可以享受美食和社交聚餐，關鍵在於建立正確的飲食觀念和長期可維持的生活方式。"
  },
  {
    question: "訓練地點與時間如何安排？",
    answer: "一對一課程地點在台北市信義區的專業訓練場館，設備齊全且環境舒適。上課時間彈性，可配合你的工作時段（早上6點至晚上10點皆可預約）。如果你地點不便，也提供線上遠距指導服務，在家也能有效訓練。"
  },
  {
    question: "如果中途因工作太忙無法持續怎麼辦？",
    answer: "我非常理解工作忙碌的挑戰。課程可以彈性調整時間，也可以暫停並在之後恢復。重要的是保持溝通，我們可以根據你的狀況調整訓練頻率或轉換為線上指導。許多學員都是忙碌的上班族，我會協助你找到工作與健康的平衡點。"
  },
  {
    question: "有提供試上或體驗課程嗎？",
    answer: "首次諮詢完全免費！這次諮詢會包含：體能評估、目標討論、訓練計畫建議，以及實際體驗幾個基礎動作。這讓你可以親身感受我的教學風格，我也能更了解你的需求。零風險，無壓力，讓我們先認識彼此再決定是否合作。"
  },
  {
    question: "費用大概是多少？有什麼方案可以選擇？",
    answer: "課程方案會根據你選擇的訓練頻率和形式（一對一或線上指導）而有所不同。一般來說，投資金額約等於每月一次精緻餐廳聚餐的費用。首次諮詢時我會提供詳細的方案說明和最適合你的建議。這是對自己健康最值得的長期投資。"
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-32 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            常見問題
          </h2>
          <p className="text-xl text-gray-400">
            解答你的疑慮，讓你更安心地開始
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <span className="text-xl text-white font-medium pr-8 group-hover:text-gray-200 transition-colors">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-black" />
                    ) : (
                      <Plus className="w-5 h-5 text-black" />
                    )}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-lg text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 text-lg mb-4">還有其他問題？</p>
          <button
            onClick={() => {
              document.querySelector('#booking-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-white font-medium text-lg hover:text-gray-300 transition-colors underline underline-offset-4"
          >
            直接與我聯繫
          </button>
        </motion.div>
      </div>
    </section>
  );
}
