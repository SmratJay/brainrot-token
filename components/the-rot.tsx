"use client"

import { motion } from "framer-motion"
import { useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"

export default function TheRot() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1])
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0])

  const rotMessages = [
    {
      text: "Your feed is cooked.",
      alternates: ["Your feed is irreparable.", "Your feed is terminal.", "Your feed is beyond repair.", "Your feed is corrupted.", "Your feed is unsalvageable.", "Your feed is fried.", "Your feed is demolished.", "Your feed is obliterated.", "Your feed is finished.", "Your feed is cooked."],
      subtext: "Algorithm knows you better than your therapist.",
      delay: 0,
    },
    {
      text: "Attention span: 3 seconds.",
      alternates: ["Attention span: nonexistent.", "Attention span: 2.5 seconds.", "Attention span: goldfish-tier.", "Attention span: ADHD maxed.", "Attention span: TikTok brain.", "Attention span: zero.", "Attention span: negative.", "Attention span: what?", "Attention span: refresh.", "Attention span: 3 seconds."],
      subtext: "If you made it past this sentence, you're built different.",
      delay: 0.2,
    },
    {
      text: "Reality is an algorithm.",
      alternates: ["Reality is synthetic.", "Reality is procedural.", "Reality is simulated.", "Reality is computed.", "Reality is generated.", "Reality is rendered.", "Reality is scripted.", "Reality is programmed.", "Reality glitched out.", "Reality is an algorithm."],
      subtext: "What's real? Probably not what you think.",
      delay: 0.4,
    },
    {
      text: "Touch grass? Never.",
      alternates: ["Touch grass? Impossible.", "Touch grass? Too late.", "Touch grass? What's grass?", "Touch grass? Not happening.", "Touch grass? Myth.", "Touch grass? Cringe.", "Touch grass? Expired.", "Touch grass? Unfamiliar concept.", "Touch grass? ERROR 404.", "Touch grass? Never."],
      subtext: "Grass doesn't have notifications or dopamine hits.",
      delay: 0.6,
    },
    {
      text: "Memes are currency.",
      alternates: ["Memes are reality.", "Memes are everything.", "Memes are survival.", "Memes are oxygen.", "Memes are truth.", "Memes are power.", "Memes are destiny.", "Memes are inevitable.", "Memes are existence.", "Memes are currency."],
      subtext: "Your portfolio? Screenshots and reactions.",
      delay: 0.8,
    },
    {
      text: "Everything loops back.",
      alternates: ["Everything repeats.", "Everything is recursive.", "Everything cycles.", "Everything is circular.", "Everything returns.", "Everything echoes.", "Everything rewinds.", "Everything déjà vus.", "Everything reruns.", "Everything loops back."],
      subtext: "2024 cycle just speedrunning 2023.",
      delay: 1.0,
    },
  ]

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [textIndexes, setTextIndexes] = useState(rotMessages.map(() => 0))

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden bg-gradient-to-b from-black/40 via-black/20 to-black/40"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="2" /%3E%3C/filter%3E%3Crect width="400" height="400" filter="url(%23noiseFilter)"/%3E%3C/svg%3E")',
          backgroundSize: "400px 400px",
        }}
      />

      <motion.div style={{ opacity, y }} className="relative z-10 max-w-5xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-7xl font-black mb-4 text-foreground text-center"
        >
          The Rot
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto"
        >
          A glimpse into what we've become. The inevitable consequence of infinite scroll and zero accountability.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rotMessages.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: item.delay,
                ease: i === 0 ? "easeOut" : i === 1 ? [0.25, 0.1, 0.25, 1] : i === 2 ? [0.6, -0.05, 0.01, 0.99] : "easeInOut"
              }}
              onMouseEnter={() => {
                setHoveredIndex(i)
                setTextIndexes(prev => {
                  const newIndexes = [...prev]
                  newIndexes[i] = (newIndexes[i] + 1) % item.alternates.length
                  return newIndexes
                })
              }}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative p-6 rounded-xl border border-green-400/30 bg-gradient-to-br from-green-400/5 to-cyan-400/5 hover:border-green-400/60 hover:from-green-400/15 hover:to-cyan-400/15 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-green-400/10 to-purple-500/10" />
              <div className="relative z-10">
                <motion.p 
                  className="text-2xl md:text-3xl font-black text-green-300 mb-2"
                  animate={hoveredIndex === i ? { x: [0, -2, 2, 0] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {item.alternates[textIndexes[i]]}
                </motion.p>
                <p className="text-muted-foreground text-sm md:text-base">{item.subtext}</p>
              </div>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="relative p-6 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5 backdrop-blur-sm overflow-hidden md:col-start-1 transform md:-rotate-1"
            style={{ marginTop: "-8px" }}
          >
            <div className="relative z-10">
              <p className="text-xl md:text-2xl font-black text-purple-300/60 mb-2">You're still reading.</p>
              <p className="text-muted-foreground/50 text-sm">Impressive. Or concerning.</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
