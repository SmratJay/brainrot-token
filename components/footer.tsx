"use client"

import { motion } from "framer-motion"
import { X, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-foreground/10 bg-gradient-to-t from-black to-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="whitespace-nowrap text-[10px] text-muted-foreground/10 font-mono py-2"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back. Everything loops back.
        </motion.div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-2xl md:text-3xl font-bold text-foreground mb-2">GGs. Average brain is cooked.</p>
          <p className="text-muted-foreground">Join the rot and embrace the chaos.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-8"
        >
          <motion.a
            href="https://x.com/i/communities/2009484003301032143"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            className="p-4 rounded-full border border-purple-500/40 hover:border-purple-500/80 hover:bg-purple-500/10 transition-all duration-300 group"
          >
            <X className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
          </motion.a>
          <motion.a
            href="https://pump.fun/coin/8pDdGvHPVc4sJ2j2RLyHA98gsTrRYayLNwqAEa9Rpump"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: -5 }}
            className="p-4 rounded-full border border-green-400/40 hover:border-green-400/80 hover:bg-green-400/10 transition-all duration-300 group"
          >
            <MessageCircle className="w-6 h-6 text-green-400 group-hover:text-green-300" />
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-foreground/5 text-center text-sm text-muted-foreground"
        >
          <p>© 2025 BRAINROT. All brains cooked. No utility, just rot.</p>
        </motion.div>
      </div>
    </footer>
  )
}
