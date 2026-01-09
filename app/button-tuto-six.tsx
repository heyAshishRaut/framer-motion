"use client"
import {motion, useAnimate} from "motion/react"

export default function Six() {
    const [scope, animate] = useAnimate()
    const startAnimating = async () => {
        await animate("button",
            {
                width: "5rem",
                borderRadius: "1000px"
            },
            {
                duration: 0.3
            }
        )
        animate("button",
            {
                opacity: 1,
                scale: [1, 1.2, 0.8, 1],
                backgroundImage: "linear-gradient(to right, #00FF99, #00CCFF"
            },
            {
                duration: 0.7
            }
        )
        animate(".text",
            {
                display: "none"
            },
            {
                duration: 0.1
            }
        )
        // animate(".spinning-circle",
        //     {
        //         opacity: 1,
        //         scale: [0, 1.2, 0.8, 1, 1.2, 1, 0.8, 1]
        //     },
        //     {
        //         duration: 0.5
        //     }
        // )
    }

    return (
        <div ref={scope} className={`relative w-60 h-20 flex items-center justify-center`}>
            <motion.button
                onClick={startAnimating}
                style={{
                    width: "30rem"
                }}
                className={`cursor-pointer h-20 rounded-xl flex items-center justify-center text-lg text-white bg-gradient-to-r from-purple-500 via-violet-600 to-indigo-400`}>
                <span className={`text`}>Purchase</span>
            </motion.button>
            {/*<motion.div*/}
            {/*    style = {{*/}
            {/*        opacity: 0*/}
            {/*    }}*/}
            {/*    className={`spinning-circle h-20 w-20 rounded-full bg-green-400 absolute m-auto`}></motion.div>*/}
        </div>
    )
}