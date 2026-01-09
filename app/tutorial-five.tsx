"use client"
import { motion } from "motion/react";
import one from "../public/five/one.avif"
import two from "../public/five/three.avif"
import {useEffect, useRef, useState} from "react";

type Song = {
    title: string,
    movie: string,
    image: any
}
const songs: Song[] = [
    {
        title: "Saiyaan Psycho",
        movie: "Saaho 01",
        image: one
    },
    {
        title: "Bad Boy",
        movie: "Saaho 02",
        image: two
    }
]

const useOutsideClick = (callback: () => void) => {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if(ref.current && !ref.current.contains(event.target as Node)) {
                callback()
            }
        }
        document.addEventListener("click", handleClick)
        return () => {
            document.removeEventListener("click", handleClick)
        }
    }, [callback])
    return ref
}

export default function TutorialFive() {
    const ref = useOutsideClick(() => setCurrent(null))
    const [current, setCurrent] = useState<Song | null>(null)

    return (
        <div className={`relative h-full w-full bg-gray-200/30 flex items-center justify-center py-20`}>
            {
                current && (
                    <motion.div
                         ref={ref}
                         layoutId={`card-${current.title}`}
                         className={`bg-neutral-500/70 backdrop-blur-lg absolute w-[500px] p-5 rounded-4xl inst-0 m-auto flex flex-col gap-y-2`}>
                        <motion.img
                            layoutId={`card-image-${current.title}`}
                            src={current?.image.src} alt="image" className={`object-cover rounded-2xl aspect-square h-[300px] w-[300px]`} />
                        <div className={`flex flex-col`}>
                            <motion.div
                                layoutId={`card-title-${current.title}`}
                                className={`font-serif text-5xl text-white`}>{current.title}</motion.div>
                            <motion.div
                                layoutId={`card-subtitle-${current.title}`}
                                className={`font-sans text-xl text-gray-200`}>{current.movie}</motion.div>
                        </div>
                        <motion.div
                            layoutId={`card-button-${current.title}`}
                            className={`self-end font-sans text-white bg-green-400 px-8 py-3 rounded-full`}>Play Now</motion.div>
                    </motion.div>
                )
            }

            <div className={`w-[450px] rounded-3xl  p-4 flex flex-col gap-y-4 bg-white`}>
                {
                    songs.map((song, idx) => (
                        <motion.div
                            layoutId={`card-${song.title}`}
                            key={idx} onClick={() => setCurrent(song)} className={`w-full flex gap-x-4 p-2 bg-gray-200 rounded-2xl`}>
                            <motion.img
                                layoutId={`card-image-${song.title}`}
                                src={song.image.src} alt="image" className={`aspect-square object-cover rounded-full h-[100px] w-[100px]`} />
                            <div className={`flex-1 h-full flex flex-col pr-2`}>
                                <motion.div
                                    layoutId={`card-title-${song.title}`}
                                    className={`font-serif text-3xl`}>{song.title}</motion.div>
                                <motion.div
                                    layoutId={`card-subtitle-${song.title}`}
                                    className={`font-sans text-lg text-neutral-500`}>{song.movie}</motion.div>
                                <motion.div
                                    layoutId={`card-button-${song.title}`}
                                    className={`self-end text-[15px] text-white font-sans bg-green-400 py-1 px-4 rounded-full`}>Play</motion.div>
                            </div>
                        </motion.div>
                    ))
                }
            </div>
        </div>
    )
}