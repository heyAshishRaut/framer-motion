"use client"
import {AnimatePresence, motion} from "motion/react"
import {useState} from "react"

export default function TutorialTwo() {
    const [open, setOpen] = useState(true)

    return (
        <>
            <AnimatePresence>
                {
                    open && (
                        // Outer Div
                        <motion.div
                            initial = {{
                                opacity: 0,
                                scale: 0.95,
                                filter: "blur(10px)"
                            }}
                            animate = {{
                                opacity: 1,
                                scale: 1,
                                filter: "blur(0px)"
                            }}
                            exit = {{
                                opacity: 0,
                                scale: 0.95,
                                filter: "blur(10px)"
                            }}
                            transition={{
                                duration: 0.5,
                                ease: "easeInOut"
                            }}
                            className={`w-[400px] h-[500px] text-[14px] p-4 text-black rounded-2xl bg-gray-300 flex flex-col gap-y-4`}>
                            <div className={`flex flex-col gap-y-2`}>
                                <div className={`text-xl`}>Organization UI Components</div>
                                <div>Clerk's UI components add turn-key simplicity to complex Organization management tasks.
                                </div>
                            </div>
                            {/* Exit Button */}
                            <div
                                onClick={() => setOpen(!open)}
                                className={`cursor-pointer self-center bg-blue-700 text-white px-5 py-2 rounded-xl flex items-center gap-x-2`}>
                                <div className={`h-3 w-3 bg-white rounded-full`}></div>
                                <div>Clerk</div>
                            </div>
                            {/* Content Div */}
                            <div
                                className={`relative flex-1 w-full border border-neutral-600/40 bg-neutral-400/40 rounded-xl`}>
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        scale: 0.98,
                                        filter: "blur(10px)"
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        scale: 1,
                                        filter: "blur(0px)"
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: "easeInOut"
                                    }}
                                    className={`absolute inset-0 w-full divide-y divide-neutral-600/40`}>
                                    <div className={`h-1/4 w-full p-2 flex flex-col`}>
                                        <div className={`text-[15px]`}>Organization UI Components</div>
                                        <div className={`text-[13px]`}>Clerk's UI components add turn-key simplicity to
                                            complex.
                                        </div>
                                    </div>
                                    <div className={`h-1/4 w-full p-2 flex flex-col`}>
                                        <div className={`text-[15px]`}>Organization UI Components</div>
                                        <div className={`text-[13px]`}>Clerk's UI components add turn-key simplicity to
                                            complex.
                                        </div>
                                    </div>
                                    <div className={`h-1/4 w-full p-2 flex flex-col`}>
                                        <div className={`text-[15px]`}>Organization UI Components</div>
                                        <div className={`text-[13px]`}>Clerk's UI components add turn-key simplicity to
                                            complex.
                                        </div>
                                    </div>
                                    <div className={`h-1/4 w-full p-2 flex flex-col`}>
                                        <div className={`text-[15px]`}>Organization UI Components</div>
                                        <div className={`text-[13px]`}>Clerk's UI components add turn-key simplicity to
                                            complex.
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </>
    )
}