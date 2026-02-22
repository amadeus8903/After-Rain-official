"use client"

import { motion } from "framer-motion"

const values = [
  {
    number: "01",
    title: "Innovation",
    titleJa: "革新",
    description: "常に最先端の技術を追求し、既成概念にとらわれない発想でクライアントの課題解決に挑みます。",
  },
  {
    number: "02",
    title: "Trust",
    titleJa: "信頼",
    description: "透明性の高いコミュニケーションと確かな成果で、長期的なパートナーシップを構築します。",
  },
  {
    number: "03",
    title: "Growth",
    titleJa: "成長",
    description: "クライアントと共に成長し続けることで、持続可能なビジネスの発展を実現します。",
  },
]

export function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 lg:py-32" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.25em]" style={{ color: "rgba(10, 25, 47, 0.4)" }}>
            PHILOSOPHY
          </p>
          <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#0A192F" }}>
            企業理念
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: "rgba(10, 25, 47, 0.6)" }}>
            {"「雨のあとには、必ず晴れる。」"}<br />
            テクノロジーの力で企業の課題を解決し、その先にある成長と可能性を切り拓くことが、私たちの使命です。
          </p>
        </motion.div>

        <div className="grid gap-0 md:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={value.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="border-t py-10 md:border-t-0 md:border-l md:py-0 md:pl-8 md:pr-8"
              style={{ borderColor: "rgba(10, 25, 47, 0.1)" }}
            >
              <span className="text-xs font-medium tracking-widest" style={{ color: "rgba(10, 25, 47, 0.25)" }}>
                {value.number}
              </span>
              <h3 className="mt-4 text-xl font-bold" style={{ color: "#0A192F" }}>
                {value.title}
              </h3>
              <p className="mt-1 text-sm font-medium" style={{ color: "rgba(10, 25, 47, 0.45)" }}>
                {value.titleJa}
              </p>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(10, 25, 47, 0.6)" }}>
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
