"use client"

import { motion } from "framer-motion"
import { useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { toast } from "sonner"

export default function BrainrotCoding() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const { scrollYProgress: contentScroll } = useScroll({ target: contentRef })
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1])
  const codeY = useTransform(contentScroll, [0, 1], [0, -50])
  
  const [errorLines, setErrorLines] = useState<{ [key: string]: number }>({})

  const handleCopy = (title: string) => {
    toast("Copied. (It won't help.)", {
      duration: 2000,
    })
  }

  const triggerRandomError = (sectionIdx: number) => {
    const randomLine = Math.floor(Math.random() * 7)
    setErrorLines(prev => ({ ...prev, [`${sectionIdx}-${randomLine}`]: Date.now() }))
    setTimeout(() => {
      setErrorLines(prev => {
        const newErrors = { ...prev }
        delete newErrors[`${sectionIdx}-${randomLine}`]
        return newErrors
      })
    }, 1500)
  }

  const codeSections = [
    {
      title: "The Infinite Loop",
      lines: [
        "while(scrolling) {",
        "  if (dopamine_hit === true) {",
        '    console.log("found purpose");',
        "  } else {",
        "    scroll();",
        "  }",
        "}",
      ],
    },
    {
      title: "The Algorithm",
      lines: [
        "function trainBrain() {",
        "  const reality = parseFloat(undefined);",
        "  const truth = Math.random() > 0.5;",
        "  return {",
        "    makeSense: false,",
        "    butFeelsRight: true,",
        "  };",
        "}",
      ],
    },
    {
      title: "Error Handling",
      lines: [
        "try {",
        "  touchGrass();",
        "} catch (error) {",
        '  console.error("too late");',
        "  openTwitter();",
        "  repeat();",
        "}",
      ],
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-black/20 via-black/40 to-black/20"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="3" /%3E%3C/filter%3E%3Crect width="400" height="400" filter="url(%23noiseFilter)"/%3E%3C/svg%3E")',
          backgroundSize: "400px 400px",
        }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-7xl font-black mb-4 text-center text-foreground"
        >
          Brainrot Coding
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto"
        >
          Where logic goes to die and syntax errors feel like home. Welcome to the brain-rot environment.
        </motion.p>

        <motion.div ref={contentRef} style={{ y: codeY }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {codeSections.map((section, sectionIdx) => (
            <motion.div
              key={sectionIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIdx * 0.15 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative bg-black/50 border border-purple-500/40 rounded-xl p-6 backdrop-blur-sm hover:border-purple-500/80 transition-all duration-300 h-full overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider">{section.title}</h3>
                  <button
                    onClick={() => handleCopy(section.title)}
                    onMouseEnter={() => triggerRandomError(sectionIdx)}
                    className="text-xs text-cyan-500/60 hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                </div>

                <div className="font-mono text-xs md:text-sm space-y-1.5">
                  {section.lines.map((line, i) => {
                    const isError = errorLines[`${sectionIdx}-${i}`]
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                        className="flex items-start"
                        animate={isError ? { 
                          backgroundColor: ["rgba(239, 68, 68, 0)", "rgba(239, 68, 68, 0.2)", "rgba(239, 68, 68, 0)"],
                        } : {}}
                      >
                        <span className="text-cyan-500/60 mr-3 select-none flex-shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className={`leading-relaxed transition-colors ${isError ? 'text-red-400' : 'text-green-300'}`}>
                          {line.split("(").map((part, idx) =>
                            idx === 0 ? (
                              part
                            ) : (
                              <span key={idx}>
                                <span className="text-yellow-400">{"("}</span>
                                {part}
                              </span>
                            ),
                          )}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>

                <motion.div
                  className="absolute bottom-0 right-0 w-1 h-8 bg-gradient-to-t from-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 p-6 rounded-xl bg-gradient-to-r from-green-400/10 to-cyan-400/10 border border-green-400/30 backdrop-blur-sm text-center"
        >
          <p className="text-muted-foreground">
            <span className="text-green-400 font-bold">$BRAINROT</span> is the native token of this ecosystem. No
            utility, no whitepaper, just pure unfiltered onchain brainrot.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
