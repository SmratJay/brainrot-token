"use client"

import { motion } from "framer-motion"
import { useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function AISlop() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1])

  const categories = ["AI Takes", "Politics", "Memes", "Crypto"]

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center py-20">
      <motion.div style={{ opacity }} className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-black mb-16 text-center text-foreground"
        >
          AI Slop Generator
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: i * 0.3 }}
              className="p-8 rounded-xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/30 hover:border-pink-500/60 text-center cursor-pointer group"
            >
              <p className="text-xl md:text-2xl font-bold text-pink-400 group-hover:text-pink-300 transition-colors">
                {category}
              </p>
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: i * 0.3 }}
                className="mt-4 text-sm text-muted-foreground"
              >
                Loading...
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
