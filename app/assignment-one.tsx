"use client"
import {AnimatePresence, motion} from "motion/react"
import img1 from "../public/assignment-one/one.avif"
import img2 from "../public/assignment-one/four.avif"
import img3 from "../public/assignment-one/three.avif"
import React, { useState } from "react"

type Items = {
    title: string,
    description: string,
    image: any,
    paragraph: Description[]
}

type Description = {
    description: string
}

export default function AssignmentOne() {
    const items: Items[] = [
        {
            title: "Immersive Sound",
            description: "Hear music the way it was meant.",
            image: img1,
            paragraph: [
                {
                    description: "Linear was developed with a specific purpose: to empower product teams to do their best work. Every aspect is intentionally designed to help teams focus on what they do best: Planning, building, and shipping great products."
                }
            ]
        },
        {
            title: "Powerful",
            description: "Enjoy upto 30 hours of total playtime.",
            image: img2,
            paragraph: [
                {
                    description: "Linear is built in pursuit of high-performance. With its keyboard-first design, realtime sync, and zero-friction workflows, it delivers a focused experience ideal for fast-paced development environments."
                }
            ]
        },
        {
            title: "Maximum Comfort",
            description: "So light, you'll forget they're there.",
            image: img3,
            paragraph: [
                {
                    description: "We believe that there is a lost art of building software. A craftsmanship that yields products of an exceptional, almost magical, quality."
                }
            ]
        }
    ]

    const [data, setData] = useState<Items | null>(null)

    const parentVariant = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    }

    const childVariant = {
        hidden: {
            opacity: 0,
            filter: "blur(10px)",
            y: 10
        },
        show: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                duration: 0.3,
                ease: "easeIn"
            }
        }
    }

    return (
        <div className={`h-screen w-screen bg-white px-[120px]`}>
            <motion.div
                variants = {parentVariant}
                initial = "hidden"
                animate = "show"
                className={`h-full w-full flex items-center justify-center gap-x-2`}>
                {
                    items.map((item, index) => (
                        <motion.div
                             /* @ts-ignore */
                             variants = {childVariant}
                             whileTap = {{
                                 scale: 0.96
                             }}
                             key={index}
                             style={{
                                 backgroundImage: `url(${item.image.src})`,
                                 backgroundSize: "cover",
                                 backgroundPosition: "center"
                             }}
                             onClick={() => { setData(item) }}
                             className={`cursor-pointer relative h-[350px] w-[350px] rounded-3xl overflow-hidden bg-neutral-300/50 flex`}>

                            <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-white/70 [mask-image:linear-gradient(to_top,black,transparent)] h-full w-full backdrop-blur-xs`}></div>

                            <div className={`absolute inset-0 h-full w-full z-20 px-5 py-4 flex flex-col justify-end`}>
                                <div className={`font-serif text-4xl`}>{item.title}</div>
                                <div className={`text-md font-sans text-neutral-500`}>{item.description}</div>
                            </div>
                        </motion.div>
                    ))
                }
                <AnimatePresence>
                    {
                        data && (
                            <motion.div
                                initial = {{
                                    opacity: 0
                                }}
                                animate = {{
                                    opacity: 1
                                }}
                                exit = {{
                                    opacity: 0
                                }}
                                transition = {{
                                    duration: 0.4,
                                    ease: "easeIn"
                                }}
                                className={`absolute inset-0 backdrop-blur-lg flex items-center justify-center`}>
                                <motion.div
                                    initial = {{
                                        opacity: 0,
                                        y: 20,
                                        filter: "blur(10px)"
                                    }}
                                    animate = {{
                                        opacity: 1,
                                        y: 0,
                                        filter: "blur(0px)"
                                    }}
                                    exit = {{
                                        opacity: 0
                                    }}
                                    transition = {{
                                        duration: 0.4,
                                        ease: "easeIn"
                                    }}
                                    style={{
                                        overflowY: "scroll",
                                        scrollbarWidth: "none",
                                        msOverflowStyle: "none"
                                    }}
                                    className={`relative w-[50%] scrollbar-hide overflow-y-scroll p-8 rounded-[46px] bg-neutral-700/10 border border-neutral-700/20`}>
                                    <motion.div
                                        whileTap = {{
                                            scale: 0.96
                                        }}
                                        onClick = {() => { setData(null) }} className={`cursor-pointer absolute top-8 right-8 bg-neutral-300 p-3 rounded-full border border-neutral-400/30`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                             strokeWidth="1" stroke="currentColor" className="size-7">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                                        </svg>
                                    </motion.div>
                                    <div className={`h-full w-full flex flex-col gap-y-6`}>
                                        <div
                                            style = {{
                                                backgroundImage: `url(${data?.image.src})`,
                                                backgroundSize: "cover",
                                                backgroundPosition: "center"
                                            }}
                                            className={`h-[350px] w-[350px] rounded-[24px] bg-neutral-600/10 border border-neutral-600/20 flex items-center justify-center`}>

                                        </div>
                                        <div>
                                            <div className={`font-serif text-6xl`}>{data?.title}</div>
                                            <div className={`text-xl text-neutral-700/70`}>{data?.description}</div>
                                        </div>
                                        <div className={``}>
                                            {
                                                data?.paragraph.map((item, index) => (
                                                    <div key={index} className={`font-sans text-neutral-700/70`}>
                                                        {item.description}
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        )
                    }
                </AnimatePresence>
            </motion.div>
        </div>
    )
}