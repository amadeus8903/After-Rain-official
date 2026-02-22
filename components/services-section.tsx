"use client"

import { motion } from "framer-motion"

const services = [
  {
    title: "デジタルマーケティング",
    subtitle: "Digital Marketing",
    image: "/images/service-marketing.jpg",
  },
  {
    title: "AI・データ分析",
    subtitle: "AI & Data Analytics",
    image: "/images/service-ai.jpg",
  },
  {
    title: "DX支援・システム開発",
    subtitle: "DX & Development",
    image: "/images/service-dx.jpg",
  },
  {
    title: "クリエイティブ制作",
    subtitle: "Creative Production",
    image: "/images/service-creative.jpg",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Wide banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="group relative mb-6 cursor-pointer overflow-hidden rounded-2xl"
          data-hover
        >
          <div className="relative aspect-[21/7] overflow-hidden md:aspect-[21/6]">
            <img
              src="/images/service-banner.jpg"
              alt="事業について"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              crossOrigin="anonymous"
            />
            {/* Dark overlay for text readability */}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: "rgba(0, 10, 30, 0.45)" }}
            />
            {/* Centered text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p
                className="mb-2 text-xs font-medium tracking-[0.3em] md:text-sm"
                style={{ color: "rgba(255, 255, 255, 0.7)" }}
              >
                事業紹介
              </p>
              <h2
                className="mb-4 text-3xl font-bold tracking-wide md:text-5xl"
                style={{ color: "#FFFFFF" }}
              >
                Services
              </h2>
              <div className="flex items-center gap-2">
                <span
                  className="text-sm tracking-wider md:text-base"
                  style={{ color: "rgba(255, 255, 255, 0.8)" }}
                >
                  More
                </span>
                <span style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                  {"\u2192"}
                </span>
              </div>
              <div
                className="mt-1 h-[2px] w-12"
                style={{ backgroundColor: "#DC2626" }}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 md:grid-cols-2"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative cursor-pointer overflow-hidden rounded-xl"
              style={{ isolation: "isolate" }}
              data-hover
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* Image with zoom on hover */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  crossOrigin="anonymous"
                />

                {/* Deep navy overlay - hidden by default, visible on hover */}
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                  style={{ backgroundColor: "rgba(0, 20, 50, 0.7)" }}
                />

                {/* Bottom gradient for text readability (always visible, fades slightly on hover) */}
                <div
                  className="absolute right-0 bottom-0 left-0 h-2/3 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(to top, rgba(0, 8, 20, 0.85) 0%, rgba(0, 8, 20, 0.3) 50%, transparent 100%)",
                  }}
                />

                {/* Title always visible at bottom */}
                <div className="absolute right-0 bottom-0 left-0 z-10 p-6">
                  <p
                    className="mb-1 text-xs font-light tracking-widest"
                    style={{ color: "rgba(255, 255, 255, 0.5)" }}
                  >
                    {service.subtitle}
                  </p>
                  <h3
                    className="text-lg font-bold"
                    style={{ color: "rgba(255, 255, 255, 0.95)" }}
                  >
                    {service.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
