"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import CopyAddress from "@/components/copy-address"
import { useRef, useState } from "react"

export default function Tokenomics() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const [showModal, setShowModal] = useState(false)

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: 'url("/images/image.png")',
      }}
    >
      <motion.div 
        className="absolute inset-0 bg-black/40 z-0" 
        style={{ y: bgY }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 z-0" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-black mb-16 text-foreground drop-shadow-lg"
        >
          WTF
        </motion.h2>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-xl border border-purple-400/60 bg-purple-900/40 backdrop-blur-sm hover:bg-purple-900/60 transition-colors"
          >
            <p className="text-2xl md:text-3xl font-bold text-purple-300 mb-4">No roadmap.</p>
            <p className="text-lg text-purple-200/80">Just vibes.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-xl border border-cyan-400/60 bg-cyan-900/40 backdrop-blur-sm hover:bg-cyan-900/60 transition-colors"
          >
            <motion.p 
              className="text-2xl md:text-3xl font-bold text-cyan-300 mb-4"
              animate={{
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 1,
              }}
            >
              No utility<motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}>?</motion.span>
            </motion.p>
            <p className="text-lg text-cyan-200/80">Just pure rot.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 rounded-xl border border-yellow-400/60 bg-yellow-900/40 backdrop-blur-sm hover:bg-yellow-900/60 transition-colors relative group"
          >
            <motion.div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setShowModal(true)}
              whileHover={{ scale: 1.02 }}
            />
            <p className="text-lg text-yellow-200/80 mb-4">Contract Address (Solana)</p>
            <CopyAddress address="8pDdGvHPVc4sJ2j2RLyHA98gsTrRYayLNwqAEa9Rpump" />
          </motion.div>
        </div>
        
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="p-8 rounded-xl border border-green-400/60 bg-black/90 backdrop-blur-md max-w-md"
            >
              <p className="text-2xl font-bold text-green-400 mb-4">You expected more?</p>
              <p className="text-muted-foreground">There's nothing here.</p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
