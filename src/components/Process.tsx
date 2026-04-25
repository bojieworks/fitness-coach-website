'use client'
import { motion } from "motion/react";
import { MessageCircle, ClipboardList, Dumbbell, Trophy } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "免費諮詢",
    description: "深入了解你的目標、體能狀況與生活型態，評估最適合的訓練方向"
  },
  {
    icon: ClipboardList,
    title: "客製計畫",
    description: "根據你的需求設計專屬訓練與飲食計畫，確保每一步都朝目標前進"
  },
  {
    icon: Dumbbell,
    title: "開始訓練",
    description: "專業指導每個動作，即時調整強度，讓訓練既安全又有效率"
  },
  {
    icon: Trophy,
    title: "達成目標",
    description: "看見成果、建立信心，更重要的是養成能維持一輩子的健康習慣"
  }
];

export function Process() {
  return (
    <section className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            開始改變的流程
          </h2>
          <p className="text-xl text-gray-400">
            簡單四步驟，開啟你的蛻變之旅
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-zinc-700 to-transparent -z-10" />
              )}

              <div className="text-center">
                <div className="relative inline-block mb-8">
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl" />
                  <div className="relative bg-white w-24 h-24 rounded-full flex items-center justify-center">
                    <step.icon className="w-12 h-12 text-black" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-black border-2 border-white rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
