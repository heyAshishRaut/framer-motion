"use client"

import {div} from "framer-motion/m";
import { motion } from "motion/react";
import {useState} from "react";

const items = [
    {
        title: "About"
    },
    {
        title: "Contact us"
    },
    {
        title: "Testimonial"
    },
    {
        title: "Create"
    },
    {
        title: "Feedback"
    }
]

export default function Navbar() {
    const [hover, setHover] = useState<number  | null>(null)

    return (
        <div className={`h-full w-full flex items-center justify-center`}>

            <div className={`flex items-center`}>
                {
                    items.map((item: any, index: number) => (
                        <div
                            key={index}
                            onMouseEnter={() => setHover(index)}
                            onMouseLeave={() => setHover(null)}
                            className={`relative text-neutral-700 py-3 px-6 rounded-full bg-gray-200/50`}>
                            {
                                hover === index && (
                                    <motion.div
                                        layoutId="hover"
                                        className={`absolute inset-0 rounded-full w-full h-full bg-blue-700/30`}></motion.div>
                                )
                            }
                            <span className={`relative`}>{item.title}</span>
                        </div>
                    ))
                }
            </div>

        </div>
    )
}