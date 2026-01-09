"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import Hero from "@/components/hero"
import TheRot from "@/components/the-rot"
import BrainrotCoding from "@/components/brainrot-coding"
import Tokenomics from "@/components/tokenomics"
import Footer from "@/components/footer"
import { toast } from "sonner"

export default function Page() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 100], [1, 0.8])
  const [showAttentionTest, setShowAttentionTest] = useState(false)
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAttentionTest(true)
    }, 15000)

    return () => clearTimeout(timer)
  }, [])

  const handleAttentionClick = () => {
    setShowAttentionTest(false)
    setGlitch(true)
    
    window.scrollTo({ 
      top: window.scrollY + (Math.random() > 0.5 ? 100 : -100), 
      behavior: "auto" 
    })
    
    setTimeout(() => {
      setGlitch(false)
    }, 500)
  }

  return (
    <motion.div 
      ref={containerRef} 
      style={{ opacity }} 
      className="min-h-screen bg-background relative"
      animate={glitch ? { 
        x: [0, -5, 5, -5, 5, 0],
        filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
      } : {}}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <TheRot />
      <BrainrotCoding />
      <Tokenomics />
      <Footer />
      
      <AnimatePresence>
        {showAttentionTest && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <motion.button
              onClick={handleAttentionClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300"
              animate={{
                boxShadow: [
                  "0 0 10px rgba(168,85,247,0.3)",
                  "0 0 20px rgba(168,85,247,0.6)",
                  "0 0 10px rgba(168,85,247,0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              Still here?
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
