'use client'
import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "林雅婷",
    role: "行銷經理",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    rating: 5,
    content: "Kevin教練非常專業且有耐心，針對我的需求設計訓練計畫，讓我在3個月內減重10公斤，最重要的是學會了正確的飲食觀念。"
  },
  {
    name: "黃建國",
    role: "軟體工程師",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    rating: 5,
    content: "長期久坐導致的腰痛問題，在教練的指導下獲得大幅改善。訓練過程循序漸進，讓我這個完全沒運動基礎的人也能堅持下去。"
  },
  {
    name: "陳美玲",
    role: "創業家",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    rating: 5,
    content: "即使工作再忙碌，線上指導課程讓我能彈性安排訓練時間。教練的即時回饋和鼓勵，是我能持續進步的關鍵。"
  },
  {
    name: "王志明",
    role: "業務主管",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    rating: 5,
    content: "45歲開始運動，原本很擔心會受傷。教練根據我的年齡和體能狀況調整課程，現在體能比10年前還好！"
  },
  {
    name: "張詩涵",
    role: "護理師",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
    rating: 5,
    content: "產後想恢復身材但不知從何開始，教練的專業建議和營養規劃讓我安全有效地達成目標，現在比懷孕前更有自信。"
  },
  {
    name: "劉俊傑",
    role: "設計師",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
    rating: 5,
    content: "從瘦弱到精實的轉變，讓我找回自信。教練不只教動作，更教會我如何正確飲食增肌，整個過程收穫滿滿。"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            學員真實回饋
          </h2>
          <p className="text-xl text-gray-400">
            超過300位學員的信任與推薦
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
