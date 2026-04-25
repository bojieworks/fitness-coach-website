'use client'
import { motion } from "motion/react";
import { MessageCircle, MessageSquareHeart, MapPin, Mail } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    goal: "",
    contact: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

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
            立即預約諮詢
          </h2>
          <p className="text-xl text-gray-400">
            填寫表單或透過社群媒體聯絡我們
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-3">姓名</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors"
                  placeholder="請輸入您的姓名"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-3">訓練目標</label>
                <select
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:border-white focus:outline-none transition-colors"
                  required
                >
                  <option value="">選擇您的目標</option>
                  <option value="減脂">減脂瘦身</option>
                  <option value="增肌">增肌塑形</option>
                  <option value="體能">提升體能</option>
                  <option value="健康">改善健康</option>
                  <option value="其他">其他目標</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-3">聯絡方式</label>
                <input
                  type="text"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:border-white focus:outline-none transition-colors"
                  placeholder="電話或 LINE ID"
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-white text-black py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                送出預約
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-8">聯絡資訊</h3>

              <div className="space-y-6">
                <a
                  href="#"
                  className="flex items-center gap-4 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-white transition-all group"
                >
                  <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">LINE</div>
                    <div className="text-gray-400">@kevincoach</div>
                  </div>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-4 p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-white transition-all group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquareHeart className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">Instagram</div>
                    <div className="text-gray-400">@kevin.fitness</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-6 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-7 h-7 text-black" />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">Email</div>
                    <div className="text-gray-400">kevin@fitnesscoach.tw</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-zinc-900 rounded-2xl border border-zinc-800">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-black" />
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1">訓練地點</div>
                    <div className="text-gray-400">台北市信義區 · 線上指導</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-3xl border border-zinc-700">
              <h4 className="text-xl font-bold text-white mb-4">營業時間</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>週一至週五</span>
                  <span>06:00 - 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span>週六、週日</span>
                  <span>08:00 - 20:00</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
