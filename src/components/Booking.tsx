'use client'
import { motion } from "motion/react";
import { InlineWidget } from "react-calendly";
import { CheckCircle } from "lucide-react";

export function Booking() {
  return (
    <section id="booking-section" className="py-32 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            立即預約專屬諮詢
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            選擇最適合你的時段，開始你的改變之旅。首次諮詢完全免費，包含體能評估、目標討論與訓練計畫建議。
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 text-gray-300">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>完全免費諮詢</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>體能評估</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>客製化建議</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>無壓力諮詢</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
        >
          <div className="calendly-container">
            <InlineWidget
              url="https://calendly.com/testforbojie/30min"
              styles={{
                height: "700px",
                minWidth: "100%"
              }}
              pageSettings={{
                backgroundColor: "18181b",
                hideEventTypeDetails: false,
                hideLandingPageDetails: false,
                primaryColor: "ffffff",
                textColor: "ffffff"
              }}
              prefill={{
                customAnswers: {
                  a1: "透過個人教練網站預約"
                }
              }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 space-y-4"
        >
          <p className="text-gray-400">
            預約完成後，你會收到確認郵件與行事曆邀請
          </p>
          <p className="text-gray-500 text-sm">
            如需取消或更改時間，可直接透過郵件中的連結處理
          </p>
        </motion.div>
      </div>

      <style>{`
        .calendly-container {
          position: relative;
        }

        .calendly-inline-widget {
          background: #18181b !important;
        }

        .calendly-inline-widget iframe {
          border-radius: 1.5rem;
        }

        /* Additional dark theme styling for Calendly */
        .calendly-badge-widget {
          display: none !important;
        }

        /* Ensure smooth integration */
        .calendly-inline-widget * {
          font-family: system-ui, -apple-system, sans-serif;
        }
      `}</style>
    </section>
  );
}
