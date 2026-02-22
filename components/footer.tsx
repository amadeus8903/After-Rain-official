"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" style={{ backgroundColor: "#0A192F" }}>
      {/* Contact Section */}
      <div className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <p
              className="mb-3 text-xs font-medium tracking-[0.25em]"
              style={{ color: "rgba(255, 255, 255, 0.35)" }}
            >
              CONTACT
            </p>
            <h2
              className="text-3xl font-bold md:text-4xl"
              style={{ color: "#FFFFFF" }}
            >
              お問い合わせ
            </h2>
            <p
              className="mt-4 max-w-xl text-base leading-relaxed"
              style={{ color: "rgba(255, 255, 255, 0.55)" }}
            >
              サービスに関するご質問・ご相談など、お気軽にお問い合わせください。
            </p>

            <a
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full px-10 py-4 text-sm font-medium tracking-wider transition-all duration-300 hover:gap-5"
              style={{
                backgroundColor: "#FFFFFF",
                color: "#0A192F",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.85)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#FFFFFF"
              }}
            >
              お問い合わせはこちら
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer bottom */}
      <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row lg:px-8">
          <p
            className="text-sm font-medium tracking-wider"
            style={{ color: "rgba(255, 255, 255, 0.7)" }}
          >
            After Rain Holdings
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs transition-opacity hover:opacity-100"
              style={{ color: "rgba(255, 255, 255, 0.4)" }}
            >
              プライバシーポリシー
            </a>
            <a
              href="#"
              className="text-xs transition-opacity hover:opacity-100"
              style={{ color: "rgba(255, 255, 255, 0.4)" }}
            >
              利用規約
            </a>
          </div>
          <p
            className="text-xs"
            style={{ color: "rgba(255, 255, 255, 0.3)" }}
          >
            &copy; {new Date().getFullYear()} After Rain Holdings. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
