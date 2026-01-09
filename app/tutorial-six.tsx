"use client"
import { motion, useAnimate } from "motion/react"
import { useEffect } from "react"
import { stagger } from "motion"

export default function TutorialSix() {
    const [ scope, animate ] = useAnimate()
    const text = `If you like, I can fetch the exact version number to install (so you pick a stable version), or I can provide the exact component file you need to copy into your project setup for Luxe UI. Would you want that?`

    useEffect(() => {
        animate(
            "span",
            {
                opacity: 1,
                filter: "blur(0px)",
                y: 0
            },
            {
                duration: 0.4,
                ease: "easeInOut",
                delay: stagger(0.05)
            }
        )
    }, [])

    return (
        <div ref={scope} className={`px-[120px] text-xl font-sans text-white`}>
            {
                text.split(" ").map((word, idx) => (
                    <motion.span key={idx}
                        style = {{
                            opacity: 0,
                            filter: "blur(10px)",
                            y: 10
                        }}
                    >
                        {word} &nbsp;
                    </motion.span>
                ))
            }
        </div>
    )
}