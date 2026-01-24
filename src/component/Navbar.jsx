import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {

    async function logout() {
        const res = await fetch("https://thoughtlink-backend.onrender.com/logout", {
            method: 'post',
            credentials: 'include'
        })
        const data = await res.json();
        console.log(data.message)
        if (data.message === "okay") {
            navigate('/login')
        }
    }

    const navigate = useNavigate();
    return (
        <div className="h-screen p-4 flex flex-col  items-center gap-32 bg-orange-200">
            <button className="bg-blue-300 hover:bg-blue-400 px-1 rounded-md mt-8" onClick={() => { navigate('/dashboard') }}>Dashboard</button>
            <button className="bg-blue-300 hover:bg-blue-400 px-1 rounded-md" onClick={() => { navigate('/account') }}>Account</button>
            <button className="bg-blue-300 hover:bg-blue-400 px-1 rounded-md" onClick={() => { navigate('/yourpost') }}>Your Post</button>
            <button className="bg-blue-300 hover:bg-blue-400 px-1 rounded-md" onClick={() => { navigate('/likedpost') }}>Liked Post</button>
            <button onClick={logout} className="bg-blue-300 hover:bg-blue-400 w-20 px-1 rounded-md">logout</button>
        </div>
    )
}

export default Navbar