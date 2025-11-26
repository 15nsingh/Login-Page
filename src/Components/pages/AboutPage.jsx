import { useEffect, useState } from "react"
import { SideBarToggleButton } from "../SideBarToggleIcon"

export const AboutPage = () => {
    const [sideBarOpen, setSideBarOpen] = useState(true)

    useEffect(() => {
        const resizeToggleSideBar = () => {
            if(window.innerWidth < 768) {
                setSideBarOpen(false)
                // console.log(window.innerWidth)
            }
        }
        window.addEventListener("resize",resizeToggleSideBar)
        return () => {
            window.removeEventListener("resize",resizeToggleSideBar)
        }
    },[])
    window
    return(<div className="flex">
        <MainContent />
        <SideBar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
        
    </div>)
}

const SideBar = ({sideBarOpen, setSideBarOpen}) => {
    return(<div className= {sideBarOpen ? "fixed top-0 left-0 h-full w-full md:relative md:h-screen md:w-2/10 bg-pink-300 cursor-pointer" : "cursor-pointer text-white"} >
        <div className="fixed top-0 left-0">
        <SideBarToggleButton onClick={() => {setSideBarOpen(!sideBarOpen)}}/>
        </div>
    </div>)
}


const MainContent = () => {
    return(<div className="w-full">
        <div className="md:h-3/10 h-2/10 bg-black block"></div>
        <div className="w-full grid grid-cols-10">
            <div className="h-70 rounded-2xl m-8 shadow-2xl md:col-span-2 col-span-11 bg-red-200 -translate-y-18">
                profile
            </div>
            <div className=" h-50 rounded-2xl m-4 md:col-span-5 col-span-11 shadow-2xl bg-green-200">
                calendar
            </div>
            <div className="h-50 rounded-2xl m-4 md:col-span-3 col-span-11 shadow-2xl bg-yellow-200">
                Meeting
            </div>
        </div>
    </div>)
}

