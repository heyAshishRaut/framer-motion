"use client"
import {motion} from "motion/react"
import {useState} from "react"

export default function TutorialThree() {
    const [open, setOpen] = useState(true)

    const links = [
        {
            name: "Settings",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/>
                </svg>
            )
        },
        {
            name: "Profile",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
                </svg>

            )
        },
        {
            name: "Settings",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/>
                </svg>
            )
        },
        {
            name: "Profile",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                     stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
                </svg>

            )
        }
    ]

    const sidebarVariant = {
        open: {
            width: "250px"
        },
        closed: {
            width: "50px"
        }
    }

    const parentVariant = {
        open: {
            transition: {
                staggerChildren: 0.07,
                delayChildren: 0.1
            }
        },
        closed: {
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.1
            }
        }
    }

    const childVariant = {
        open: {
            opacity: 1,
            y: 0
        },
        closed: {
            opacity: 0,
            y: -10
        }
    }

    return (
        <div className={`h-full w-full flex text-neutral-800`}>
            {/* Sidebar */}
            <motion.div

                initial={false}
                animate={open ? "open" : "closed"}
                exit="closed"
                transition={{
                    duration: 0.4,
                    ease: "easeInOut"
                }}
            >
                <motion.div
                    initial={false}
                    variants={sidebarVariant}
                    className={`p-2 h-full bg-white flex flex-col`}>
                    <div className={` mb-10 flex items-center ${open ? "justify-between" : "justify-center"}`}>
                        {open && (<div>Dashboard</div>)}

                        <svg onClick={() => setOpen(!open)} xmlns="http://www.w3.org/2000/svg" fill="none"
                             viewBox="0 0 24 24" strokeWidth="1.5"
                             stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
                        </svg>
                    </div>
                    <motion.div variants={parentVariant}>
                        {
                            links.map((link, idx) => (
                                <motion.div
                                    variants={childVariant}
                                    key={idx}
                                    className={`flex items-center w-full p-3 ${open ? "justify-between" : "justify-center"}`}>
                                    <div>{link.icon}</div>
                                    {open && (<div>{link.name}</div>)}
                                </motion.div>
                            ))
                        }
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Navbar + Main Content */}
            <div className={`flex-1 h-full bg-neutral-600`}>

            </div>
        </div>
    )
}