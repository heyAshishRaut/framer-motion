import TutorialOne from "@/app/tutorial-one"
import TutorialTwo from "@/app/tutorial-two"
import TutorialThree from "@/app/tutorial-three"
import TutorialFour from "@/app/tutorial-four"
import LinearTeam from "@/app/linear-team"
import AssignmentOne from "@/app/assignment-one"
import TutorialFive from "@/app/tutorial-five";
import Navbar from "@/app/navbar";
import TutorialSix from "@/app/tutorial-six";
import Six from "@/app/button-tuto-six";

export default function Home() {
    return (
        <div className={`h-screen w-screen bg-black flex items-center justify-center`}>

             {/*<TutorialOne/>*/}
             {/*<TutorialTwo/>*/}
             {/*<TutorialThree/>*/}
             {/*<TutorialFour/>*/}
             {/*<TutorialFive/> */}
             {/*<Navbar/>*/}
             {/*<TutorialSix/>*/}
            {/*<Six/>*/}

              <LinearTeam/>
             {/*<AssignmentOne/>*/}
        </div>
    )
}
