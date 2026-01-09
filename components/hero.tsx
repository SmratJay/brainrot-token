"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"

export default function Hero() {
  const sectionRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollY } = useScroll()
  
  const imageBlur = useTransform(scrollY, [0, 300], [0, 3])
  const imageSaturation = useTransform(scrollY, [0, 300], [100, 85])
  
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    })
  }

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-background"
    >
      <div
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="1" /%3E%3C/filter%3E%3Crect width="400" height="400" filter="url(%23noiseFilter)"/%3E%3C/svg%3E")',
          backgroundSize: "400px 400px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 mt-12 md:mt-20"
        >
          <h1 className="text-5xl md:text-7xl font-black text-foreground mb-8 relative">
            EVERYTHING IS
          </h1>
          <motion.div
            className="relative inline-block cursor-pointer"
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            onMouseMove={handleMouseMove}
            style={{
              filter: useTransform(
                [imageBlur, imageSaturation],
                ([blur, sat]) => `blur(${blur}px) saturate(${sat}%)`
              ) as any,
            }}
          >
            <motion.img
              src="/images/IMG_5441.PNG"
              alt="BRAINROT"
              className="w-full max-w-2xl md:max-w-3xl h-auto mx-auto"
              animate={{
                rotateX: mousePosition.y * 5,
                rotateY: mousePosition.x * 5,
              }}
              transition={{ type: "spring", stiffness: 100 }}
            />
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{
                opacity: [0, 0.15, 0],
                x: [0, 2, -2, 0],
              }}
              transition={{
                duration: 0.15,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: Math.random() * 8 + 6,
              }}
              style={{
                mixBlendMode: "overlay",
                background: "linear-gradient(90deg, #0ff, #f0f, #0ff)",
              }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center mb-8"
        >
          <motion.img
            src="/images/IMG_5439.PNG"
            alt="Mascot"
            className="w-32 md:w-48 h-auto"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed"
        >
          Politics. AI Slop. 6–7 Fig Memes. Even Coding.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="https://pump.fun/coin/8pDdGvHPVc4sJ2j2RLyHA98gsTrRYayLNwqAEa9Rpump"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(74,222,128,0.8)",
            }}
            className="relative px-8 py-4 rounded-full font-bold text-lg bg-green-400 text-black hover:shadow-[0_0_20px_rgba(74,222,128,0.5)] transition-all duration-300"
          >
            BUY $BRAINROT
          </motion.a>
          <motion.a
            href="https://x.com/i/communities/2009484003301032143"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.05,
              filter: "brightness(0.8)",
            }}
            animate={{
              x: [0, -1, 1, -1, 0],
            }}
            transition={{
              x: {
                duration: 0.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                repeatDelay: 3,
              }
            }}
            className="px-8 py-4 rounded-full font-bold text-lg border-2 border-purple-500 text-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300"
          >
            JOIN THE ROT
          </motion.a>
          <motion.button
            onClick={() => {
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }}
            whileHover={{ opacity: 0.8 }}
            className="text-muted-foreground/70 hover:text-muted-foreground text-sm cursor-pointer transition-colors"
          >
            I understand the risks.
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        className="absolute right-0 top-1/2 w-96 h-96 opacity-20 pointer-events-none"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-green-400 via-purple-500 to-pink-500 blur-3xl" />
      </motion.div>
    </section>
  )
}
