"use client"
import { motion } from "motion/react"

export default function TutorialOne() {
    return (
        <motion.div
            /* The initial prop defines the starting state of your animation — how your element should look before the animation begins. */
            initial = {{
                opacity: 0,
                scale: 0.75,
                filter: "blur(10px)",
                y: 20
            }}
            /* The animate prop defines the final (target) state of your animation — where your motion component should end up after animating from its initial state. */
            animate = {{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                y: 0
            }}
            /* The transition prop controls how the animation happens — it defines the timing, easing, duration, delay, and motion behavior between initial → animate → exit. */
            transition = {{
                duration: 1,
                ease: "easeInOut" // Controls the acceleration curve of the animation.
            }}
            whileHover = {{
                rotate: -10
            }}
            className={`h-[300px] w-[200px] text-black flex items-center justify-center text-2xl rounded-xl bg-white rounded-xl`}>
            Card
        </motion.div>
    )
}

// TRANSITION PROPERTIES
// "tween" --> Default type — smooth interpolation over time
// "spring" --> Uses realistic spring physics
// "inertia" --> Continues motion with momentum (for drag)

// type = string
// stiffness --> How tight the spring is (higher = faster bounce)
// damping --> How much the spring resists motion (higher = less bounce)
// mass --> Heavier mass → slower motion
// bounce --> 0–1; controls overshoot
// restSpeed --> Threshold speed to stop

// repeatType: "loop" | "reverse" | "mirror"
// repeatDelay to add pause between repeats