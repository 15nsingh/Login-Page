import { useRef, useState } from "react"
import { SubTitle } from "../SubTitile"
import { SubTitleTwo } from "../SubTitleTwo"
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";

export const OtpPage = () => {
    const navigate = useNavigate()
    const refButt = useRef();
    const [buttonToggle, setButtonToggle] = useState(true)
    return(
        <div className='bg-primary h-screen w-full flex flex-col items-center'>
            <div className='my-20 cursor-default flex text-4xl'>
                <h1 className='text-highlight'>Webinnar</h1><h1 className='text-white'>.gg</h1>
            </div>
            <div>
                <SubTitle>Check Your Email For A Code</SubTitle>
            </div>
            <div className='mt-10'>
                <SubTitleTwo>Please confirm the verification code sent to your Email Id.</SubTitleTwo>
            </div>
            <div className='mt-3 flex'>
                <SubOtpBox number={6} buttonToggle={buttonToggle} setButtonToggle={setButtonToggle} refButt={refButt} /> 
            </div>
            <div className='mt-10'>
                <Button reference={refButt} disabled={buttonToggle} onClick={() => {
                    if(!buttonToggle){
                        console.log("Otp submitted: OTP can be passed here using state management library or lifting up the state")
                        navigate('/about')
                    }
                }}>Submit</Button>
            </div>
        </div>
    )
}


const SubOtpBox = ({number, buttonToggle, setButtonToggle, refButt}) => {
    const [values, setValues] = useState(Array(number).fill(''))
    const Use_ref = useRef([])

    const onChangehandler = (e,i) => {
        const data = e.target.value;
        if(/^\d?$/.test(data)){
            let new_Array = [...values]
            new_Array[i] = data;
            setValues(new_Array);
            if(data === ""){
                if(i > 0)Use_ref.current[i-1].focus()
            }else{
                if(i < number-1)Use_ref.current[i+1].focus()
            } // to make sure backsapce doest push the cursor to the next box but to the previous box

            if(new_Array.every((i) => {return i !== ""})){
                setButtonToggle(!buttonToggle)
                refButt.current.focus()
            } // checking new_Array becoz values gets updated in async
        }
        
        
    }

    return(<>
        {values.map((val, i) => (
            <input
            key={i}
            value={val}
            onChange={(e) => {onChangehandler(e,i)}}
            ref={(i) => {Use_ref.current.push(i)}}
            className="w-12 h-15 rounded-xl bg-textbox m-1 px-4 outline-none text-white"
            type="text"
            maxLength={1}
            inputMode="numeric" />
        ))}
    </>)
}
