import React, { useState } from 'react'
import {useLocation, useNavigate} from "react-router-dom";
import Header from './component/Header'

function Otp() {

    const navigate = useNavigate();

    const {state } = useLocation();
    const email = state?.email;

    const [otp, setOtp] = useState('')

    async function verifyOtp(e){
        e.preventDefault();
        if(otp.length !== 6){
            alert("invalid otp")
            return;
        };
        const res = await fetch('https://thoughtlink-backend.onrender.com/signup',{
            method:'post',
            credentials:'include',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({
                otp,email
            })
        })
        const data = await res.json();
        if(data.message === 'invalid otp')
        {
            console.log(data.message)
            setOtp("")
        }
        if(data.message === 'make account')
        {
            navigate('/login')
        }
    }
    return (
        <div className='h-screen w-full'>
            <Header />
            <div className='flex justify-center items-center h-full w-full bg-orange-50'>
                <form
                    onSubmit={(e)=>verifyOtp(e)} 
                    className='p-4 rounded-md w-auto bg-white flex flex-col justify-center items-center'>
                    <h1 className='text-2xl'>Verify Email</h1>
                    <input
                        className='bg-blue-100 mt-6 px-2 outline-none'
                        placeholder='Enter OTP'
                        type='number'
                        value={otp}
                        onChange={(e) => { setOtp(e.target.value) }}
                    />
                    <button
                        type='submit'
                        className='bg-blue-200 hover:bg-blue-300 px-1 rounded-md w-32 mt-6'>submit
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Otp