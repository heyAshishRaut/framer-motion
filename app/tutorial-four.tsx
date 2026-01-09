"use client"
import Image from "next/image"
import img from "../public/lec04.jpeg"
import React, {useRef, useState} from "react"
import {motion, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform} from "motion/react"

type Feature = {
    icon: React.ReactNode,
    title: string,
    description: string,
    content: React.ReactNode
}

function Card ({ feature }: { feature: Feature }) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: [ "start end", "end start" ] // elements -> starts, and viewport -> ends
    })

    const translateContent = useSpring(
        useTransform(scrollYProgress, [0, 1], [100, -200]),
        {
            stiffness: 100,
            damping: 30,
            mass: 1,
        }
    )
    const opacityContent = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
    const blur = useTransform(scrollYProgress, [0.5, 1], [0, 10])
    const scale = useTransform(scrollYProgress, [0.5, 1], [1, 0.8])

    return (
        <div ref={ref} key={feature.title} className={`grid grid-cols-2 gap-20 py-40`}>
            <motion.div
                style = {{
                    filter: useMotionTemplate`blur(${blur}px)`,
                    scale: scale
                }}
            >
                {feature.icon}
                <div className={`text-white font-semibold text-4xl`}>{feature.title}</div>
                <div className={`text-gray-400`}>{feature.description}</div>
            </motion.div>
            <motion.div
            style = {{
                y: translateContent,
                opacity: opacityContent
            }}
            >{feature.content}</motion.div>
        </div>
    )
}

export default function TutorialFour() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: [ "start end", "end start" ]
    })

    const backgrounds = ["#343434", "#00193b", "#05291c"]
    const [background, setBackground] = useState(backgrounds[0])

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const finalValue = Math.floor(latest * backgrounds.length)
        setBackground(backgrounds[finalValue])
    })

    const features: Feature[] = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="#FFFFFF" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
                </svg>
            ),
            title: "Generate ultra realistic images in seconds. 01",
            description: "With our state of the art AI, you can generate ultra realistic images in no time at all.",
            content: (
                <div>
                    <Image src={img} alt="image" height="500" width="500" className="rounded-lg"/>
                </div>
            )
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="#FFFFFF" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
                </svg>
            ),
            title: "Generate ultra realistic images in seconds. 02",
            description: "With our state of the art AI, you can generate ultra realistic images in no time at all.",
            content: (
                <div>
                    <Image src={img} alt="image" height="500" width="500" className="rounded-lg"/>
                </div>
            )
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="#FFFFFF" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
                </svg>
            ),
            title: "Generate ultra realistic images in seconds. 03",
            description: "With our state of the art AI, you can generate ultra realistic images in no time at all.",
            content: (
                <div>
                    <Image src={img} alt="image" height="500" width="500" className="rounded-lg"/>
                </div>
            )
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="#FFFFFF" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
                </svg>
            ),
            title: "Generate ultra realistic images in seconds. 04",
            description: "With our state of the art AI, you can generate ultra realistic images in no time at all.",
            content: (
                <div>
                    <Image src={img} alt="image" height="500" width="500" className="rounded-lg"/>
                </div>
            )
        }
    ]

    return (
        <motion.div
            animate = {{
                backgroundColor: background
            }}
            transition={{
                duration: 0.8,
                ease: "easeInOut"
            }}
            ref={containerRef}
            className={`min-h-full w-full flex justify-center items-center bg-neutral-900`}>
            <div className={`mx-auto max-w-4xl flex flex-col gap-10 py-40`}>
                {
                    features.map((feature, idx) => (
                        <Card key={idx} feature={feature} />
                    ))
                }
            </div>
        </motion.div>
    )
}