import { Link, useNavigate } from "react-router-dom"
import { Button } from "../Button"
import { InputBox } from "../input"
import { SubTitle } from "../SubTitile"
import { useReducer, useRef, useState } from "react"

export const EmailPage = () => {
    const[mailId,setMailId] = useState("")
    const refButt = useRef()
    const buttonToggle = (() => {
        if(mailId.trim() !== "" && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(mailId)){
            refButt.current.focus();
            return false;
        }else{
            return true;
        }
    })(); 
    const navigate = useNavigate()

    return(
        <div className='bg-primary h-screen w-full flex flex-col items-center'>
            <div className='my-20 cursor-default flex text-4xl'>
                <h1 className='text-highlight'>Webinnar</h1><h1 className='text-white'>.gg</h1>
            </div>
            <div>
                <SubTitle>Let's Get Started</SubTitle>
            </div>
            <div className='mt-8'>
                <InputBox type={"email"} placeholder={"Email Id"} value={mailId} onChange={(e) => {
                        setMailId(e.target.value);
                }}/>
            </div>
            <div className='mt-10'>
                <Button reference={refButt} disabled={buttonToggle} onClick={() => {
                    console.log("Email Id registered: "+mailId)
                    navigate('/email/otp')
                }}>Continue</Button>
            </div>
        </div>
    )
}
