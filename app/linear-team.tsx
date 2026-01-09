"use client"
import img1 from "../public/linear1.png"
import img2 from "../public/linear2.png"
import img3 from "../public/linear3.png"

import {AnimatePresence, motion} from "motion/react"
import {useState} from "react"

type Team = {
    image: any,
    id: string,
    title: string,
    desc: Desc[],
    quote: string,
    analyst?: Analyst[]
}

type Desc = {
    description: string
}

type Analyst = {
    name: string,
    value: string
}

export default function LinearTeam() {
    const team = [
        {
            image: img1,
            id: "one",
            title: "Purpose-built for development products",
            desc: [
                {
                    description: "Linear was developed with a specific purpose: to empower product teams to do their best work. Every aspect is intentionally designed to help teams focus on what they do best: Planning, building, and shipping great products."
                },
                {
                    description: "Because of its fit-to-purpose design, Linear is incredibly easy to use, but grows more powerful as you scale. It’s principled where it needs to be, but provides enough flexibility to adapt to your team’s unique way of working."
                },
                {
                    description: "We believe that this approach creates a better way to build products. And more than 15,000 product teams around the globe – from early-stage startups to public companies – agree."
                }
            ],
            quote: "“We’d tried many tools before Linear but none of them felt like they were made for the way we work. Linear was a breath of fresh air - speedy, snappy, and a pleasure to use.”",
            analyst: [
                {
                    name: "Paying customers",
                    value: "15k"
                },
                {
                    name: "Active users",
                    value: "500k+"
                },
                {
                    name: "of YC companies build with Linear",
                    value: "45%"
                },
                {
                    name: "of the top AI startups use Linear",
                    value: "66%"
                }
            ]
        },
        {
            image: img2,
            id: "two",
            title: "Designed to move fast",
            desc: [
                {
                    description: "Linear is built in pursuit of high-performance. With its keyboard-first design, realtime sync, and zero-friction workflows, it delivers a focused experience ideal for fast-paced development environments."
                },
                {
                    description: "Linear’s obsessive focus on speed not only results in improved developer productivity, but also enables teams to move faster."
                },
                {
                    description: "Companies that switch to Linear report a significant uplift in newly filed tickets, vastly reduced issue closing times, and products that ship faster."
                },
                {
                    description: "For us, speed is not just an afterthought. It’s our most important feature."
                }
            ],
            quote: "We’d tried many tools before Linear but none of them felt like they were made for the way we work. Linear was a breath of fresh air - speedy, snappy, and a pleasure to use.",
            analyst: [
                {
                    name: "Increase in filed issues",
                    value: "2x"
                },
                {
                    name: "Faster issue resolution",
                    value: "1.6x"
                }
            ]
        },
        {
            image: img3,
            id: "three",
            title: "Crafted to perfection.",
            desc: [
                {
                    description: "We believe that there is a lost art of building software. A craftsmanship that yields products of an exceptional, almost magical, quality."
                },
                {
                    description: "It’s difficult to describe this quality with words and impossible to measure it in numbers, but you can feel it when it’s there. You know it when you experience it."
                },
                {
                    description: "Achieving this product quality is a function of both the talent of its creators and the tools at their disposal. Linear was built in pursuit of giving the best product teams a tool that matches their skill and ambition."
                },
                {
                    description: "A tool with unparalleled speed, precision-engineered robustness, and pixel-perfect UI. A tool that abstracts away any impurity that stands in the way between the creator and their craft. A tool that finally lets product teams focus on what matters most:"
                },
                {
                    description: "Bringing back product experiences of the highest level of quality."
                }
            ],
            quote: "In a world of clunky, slow, and bloated tools, Linear reverses the script on all three and adds an unrivaled level of delight and polish.",
        }
    ]

    const [current, setCurrent] = useState<Team | null>(null)
    const [hovered, setHovered] = useState<string | null>(null)

    return (
        <div
            className="font-sans relative bg-black h-screen w-screen flex gap-x-2 justify-center items-center overflow-hidden">
            <AnimatePresence>
                {
                    current && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.95
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1
                            }}
                            transition={{
                                duration: 0.3,
                                ease: "easeIn"
                            }}
                            exit={{
                                opacity: 0
                            }}
                            className={`z-20 absolute h-full w-full bg-black`}>

                            <div
                                style={{
                                    overflowY: "scroll",
                                    scrollbarWidth: "none",
                                    msOverflowStyle: "none"
                                }}
                                className={`relative h-[100%] w-[65%] pb-12 -bottom-10 bg-neutral-900/80 overflow-y-auto mx-auto rounded-[36px]`}>
                                <motion.div
                                    initial={{
                                        opacity: 0
                                    }}
                                    animate={{
                                        opacity: 1
                                    }}
                                    transition={{
                                        duration: 0.7,
                                        ease: "easeIn"
                                    }}
                                    onClick={() => setCurrent(null)}
                                    className="absolute top-8 right-8 bg-neutral-800/30 rotate-[45deg] cursor-pointer rounded-full border border-gray-600/30 hover:border-neutral-700/10 hover:bg-neutral-700/50 p-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="#FFFFFF"
                                        className="size-4"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                                    </svg>
                                </motion.div>
                                <motion.div
                                    initial={false}
                                    animate={{
                                        opacity: 1
                                    }}
                                    transition={{
                                        duration: 0.3,
                                        ease: "easeIn"
                                    }}
                                    layoutId={`image-${current.title}`}
                                    style={{
                                        backgroundImage: `url(${current.image.src})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                    className={`h-full w-full flex flex-col justify-end items-center text-gray-200 text-5xl font-bold`}>
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            opacity: 1
                                        }}
                                        transition={{
                                            duration: 0.3,
                                            ease: "easeIn"
                                        }}
                                        layoutId={`title-${current.title}`} className={`w-3/5`}>{current.title}</motion.div>
                                </motion.div>
                                <div className={`w-full flex flex-col gap-y-10 items-center`}>

                                    <div className={`w-3/5 mt-10 flex flex-col gap-y-8`}>
                                        {
                                            current.desc.map((item, index) => (
                                                <div key={index} className={`text-neutral-200 font-medium text-[15px]`}>
                                                    {item.description}
                                                </div>
                                            ))
                                        }
                                    </div>
                                    <div className={`w-3/5 h-[1px] bg-neutral-800/30`}></div>
                                    <div
                                        className={`w-3/5 text-[16px] pb-30 text-gray-200 text-center font-semibold`}>{current.quote}</div>

                                </div>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence>
            {team.map((t, idx) => (
                <div key={idx} className="">
                    <motion.div
                        layoutId={`image-${t.title}`}
                        style={{
                            backgroundImage: `url(${t.image.src})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                        onMouseEnter={() => setHovered(t.id)}
                        onMouseLeave={() => setHovered(null)}
                        className="relative h-[350px] overflow-hidden w-[330px] bg-neutral-900/80 rounded-[26px] text-white font-sans cursor-pointer">
                        {/*<div className="absolute h-full w-full inset-0 [mask-image:linear-gradient(to_top,transparent,black_80%)]"/>*/}
                        <AnimatePresence>
                            {
                                hovered === t.id ? (
                                    <motion.div
                                        initial={{
                                            opacity: 0
                                        }}
                                        animate={{
                                            opacity: 1
                                        }}
                                        transition={{
                                            duration: 0.2,
                                            ease: "easeIn"
                                        }}
                                        exit={{
                                            opacity: 0
                                        }}
                                        className={`absolute h-full w-full bg-neutral-400/5`}></motion.div>
                                ) : ""
                            }
                        </AnimatePresence>
                        <div className="absolute bottom-6 px-6 z-10 text-white w-full flex items-end justify-between">
                            <motion.div layoutId={`title-${t.title}`}
                                        className="text-[20px] text-neutral-200 font-semibold font-sans">{t.title}</motion.div>
                            <div onClick={() => setCurrent(t)}
                                 className="bg-neutral-800/30 cursor-pointer rounded-full border border-gray-600/30 hover:border-neutral-700/10 hover:bg-neutral-700/50 p-3">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="#FFFFFF"
                                    className="size-4"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                </div>
            ))}
        </div>
    )
}