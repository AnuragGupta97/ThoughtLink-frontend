import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './component/Header'

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()

        if (email.trim === "" || password === "") {
            return
        }
        const res = await fetch("https://thoughtlink-backend.onrender.com/login", {
            method: "post",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        })
        const data = await res.json();
        if(data.message !== 'okay')
        {
            alert("Something went wrong")
        }
        console.log(data)
        if (data.message === "okay") {
            navigate('/dashboard')
        }
    }

    return (
        <div className='h-screen w-full'>
            <Header />
            <div className="bg-orange-50 p-5 h-full w-full justify-center items-center flex flex-col">
                <div className="h-1/2 w-1/3 bg-white shadow-xl rounded-md p-5">
                    <div className="flex justify-center">
                        <h1 className="text-2xl">Login account</h1>
                    </div>
                    <form className="flex flex-col mt-10" onSubmit={(e) => { handleSubmit(e) }}>
                        <input
                            className="outline-none px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type='email'
                            placeholder='email'
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                        />
                        <input
                            className="outline-none mt-6 px-3 py-1 m-2 bg-blue-100 rounded-md"
                            type="password"
                            placeholder='password'
                            value={password}
                            onChange={(e) => { setPassword(e.target.value) }}
                        />
                        <div className="flex justify-center">
                            <button type='submit' className="bg-blue-300 hover:bg-blue-400 mt-6 px-2 py-1 rounded-md">submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login