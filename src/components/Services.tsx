'use client'
import { motion } from "motion/react";
import { User, Monitor, Apple } from "lucide-react";

const services = [
  {
    icon: User,
    title: "一對一私人教練",
    description: "完全客製化的訓練計畫，針對你的目標與體能狀況，打造最有效的訓練方式",
    benefits: ["專屬訓練計畫", "動作即時修正", "最快達成目標"]
  },
  {
    icon: Monitor,
    title: "線上遠距指導",
    description: "不受地點限制的專業指導，隨時隨地都能接受教練的監督與建議",
    benefits: ["彈性訓練時間", "每週線上檢討", "即時訊息支援"]
  },
  {
    icon: Apple,
    title: "營養諮詢服務",
    description: "科學化的飲食規劃，讓你吃得健康又能達成目標，不需要極端節食",
    benefits: ["個人化飲食計畫", "外食建議指導", "持續飲食追蹤"]
  }
];

export function Services() {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            專業服務項目
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            選擇最適合你的訓練方式，開始你的改變之旅
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <service.icon className="w-8 h-8 text-black" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="text-gray-300 flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
