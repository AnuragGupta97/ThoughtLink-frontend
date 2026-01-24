import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './component/Header'

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("")
    const [number, setNumber] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()

        if (name.trim() === "" || number.length !== 10 || email.trim() === "" || password === "") {
            return
        }
        const res = await fetch("https://thoughtlink-backend.onrender.com/duplicateEmailVerification", {
            method: "post",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({
                name,
                number,
                email,
                password
            })
        })
        const data = await res.json();
        if(data.message !== 'okay' )
        {
            alert("something went wrong")
        }
        console.log(data)
        if (data.message === "okay") {
            navigate('/otp',{
                state:{email}
            })
        }
        console.log(data)
    }

    return (
        <div className="h-screen w-full">
            <Header />
            <div className="bg-orange-50 h-full w-full flex flex-col justify-center items-center">
                <div className="h-1/2 w-1/3 bg-white p-5 rounded-md">
                    <div className="flex justify-center items-center">
                        <h1 className="mt-5 text-2xl">make account</h1>
                    </div>
                    <form className=" mt-4 flex flex-col" onSubmit={(e) => { handleSubmit(e) }}>
                        <input
                            className="outline-none px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type='text'
                            placeholder="name"
                            value={name}
                            onChange={(e) => { setName(e.target.value) }}
                        />
                        <input
                            className="outline-none px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type='number'
                            placeholder='number'
                            value={number}
                            onChange={(e) => { setNumber(e.target.value) }}
                        />
                        <input
                            className="outline-none px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type='email'
                            placeholder='email'
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                        />
                        <input
                            className="outline-none px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type="password"
                            placeholder='password'
                            value={password}
                            onChange={(e) => { setPassword(e.target.value) }}
                        />
                        <div className="flex justify-center items-center">
                            <button type='submit' className="bg-blue-300 hover:bg-blue-400 px-2 py-1 rounded-md mt-4 w-25">submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Signup