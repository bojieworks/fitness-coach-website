'use client'
import { motion } from "motion/react";
import { Award, Users, TrendingUp } from "lucide-react";

export function About() {
  return (
    <section className="py-20 md:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-white/10 to-transparent rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800"
                alt="教練"
                className="relative rounded-3xl w-full aspect-[3/4] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-8"
          >
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                關於教練
              </h2>
              <h3 className="text-2xl text-gray-300 mb-8">
                陳建宏 Kevin Chen
              </h3>
            </div>

            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                擁有超過8年專業健身指導經驗，協助超過300位學員成功達成體態目標。我相信每個人都有改變的潛力，關鍵在於找到適合自己的方法。
              </p>
              <p>
                我的訓練哲學很簡單：科學化、個人化、永續化。不追求速成，而是建立可以維持一輩子的健康習慣。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-black" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">8+</div>
                <div className="text-gray-400">年經驗</div>
              </div>
              <div className="text-center">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-black" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">300+</div>
                <div className="text-gray-400">成功案例</div>
              </div>
              <div className="text-center">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-black" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">98%</div>
                <div className="text-gray-400">滿意度</div>
              </div>
            </div>

            <div className="pt-8 space-y-3">
              <h4 className="text-xl font-bold text-white mb-4">專業認證</h4>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                NSCA-CPT 美國國家體能協會認證私人教練
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                ACE 美國運動委員會認證專家
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                運動營養師證照
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
