import { useNavigate } from "react-router-dom"
import { Button } from "../Button"
import { InputBox } from "../input"
import { SubTitle } from "../SubTitile"
import { SubTitleTwo } from "../SubTitleTwo"
import { useRef, useState } from "react"

export const AgePage = () => {
    const [age,setAge] = useState("")
    const navigate = useNavigate()
    const refButt = useRef();
    const buttonToggle = (() => {
        if(age.trim() !== '' && age >= 1900 && age<= new Date().getFullYear()){
            refButt.current.focus();
            return false;
        }else{
            return true;
        }
    })(); // final validation
    console.log('rerender')
    return(
        <div className='bg-primary h-screen w-full flex flex-col items-center'>
            <div className='my-20 cursor-default flex text-4xl'>
                <h1 className='text-highlight'>Webinnar</h1><h1 className='text-white'>.gg</h1>
            </div>
            <div>
                <SubTitle>Verify Your Age</SubTitle>
            </div>
            <div className='mt-10'>
                <SubTitleTwo>Please confirm your birth year. This data will not be stored.</SubTitleTwo>
            </div>
            <div className='mt-3'>
                <InputBox type={"text"} placeholder={"Your Birth Year(YYYY)"} value={age} onChange={(e) => {
                    // let input = e.target.value;
                    // const reg = /^(19|20)\d$/;
                    const reg = /^\d{0,4}$/; // Check for 4 digit number
                    // const yearInput = parseInt(input,10)
                    if(reg.test(e.target.value)){
                        setAge(e.target.value);
                    }  
                }}/>
            </div>
            <div className='mt-10'>
                <Button reference={refButt} disabled={buttonToggle} onClick={() => {
                    if(!buttonToggle){console.log("DOB is: " + age); navigate('/email')}
                }}>Continue</Button>
            </div>
        </div>
    )
}
