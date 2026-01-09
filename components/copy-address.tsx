"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Copy, Check } from "lucide-react"

interface CopyAddressProps {
  address: string
}

export default function CopyAddress({ address }: CopyAddressProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-muted-foreground/60 -mb-2">You are responsible.</p>
      <motion.button
        onClick={handleCopy}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-green-400 to-purple-500 text-black font-bold hover:shadow-[0_0_20px_rgba(74,222,128,0.4)] transition-all duration-300"
      >
        {copied ? (
          <>
            <Check className="w-5 h-5" />
            Copied. Good luck.
          </>
        ) : (
          <>
            <Copy className="w-5 h-5" />
            Copy Address
          </>
        )}
      </motion.button>

      <motion.p initial={{ opacity: 0.6 }} className="font-mono text-sm text-muted-foreground break-all max-w-xs">
        {address}
      </motion.p>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-green-400 text-sm font-semibold"
          >
            ✓ Address copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
