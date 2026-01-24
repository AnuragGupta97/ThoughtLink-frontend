import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'
function LikedPost() {
    useEffect(() => {
        async function checkAuth() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/checkAuth", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            if (data.message === "invalid user") {
                navigate('/login')
            }
        }
        async function fetchLikedPost() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/fetchlikedpost", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            setLikedPost(data.message)
        }
        checkAuth()
        fetchLikedPost()
    }, [])

    async function removeLiked(removeLikedPostId){
        const res = await fetch("https://thoughtlink-backend.onrender.com/removelikedpost",{
            method:'post',
            credentials:'include',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify({
                removeLikedPostId
            })
        })
        const data = await res.json();
        setLikedPost(data.message)
    }

    const [likedPost, setLikedPost] = useState([])

    const navigate = useNavigate();

    return (
        <div className="flex h-screen overflow-hidden">
            <Navbar />
            {likedPost.length === 0 ? 
            (
                <div className="h-full w-full flex flex-1 justify-center items-center">
                    <h1 className="bg-orange-200 p-5 rounded-md">You not have any liked post</h1>
                </div>) :
                (
                    <div className="grid w-full grid-cols-3 p-5 gap-4 overflow-y-auto">
                    {likedPost.map((item, index) => {
                        return (
                            <div key={index} className="relative flex-1 border p-2 w-full h-52 rounded-md overflow-y-auto">
                                <h3 className="text-blue-500 text-underline font-bold">{item.postTitle}</h3>
                                <p className="text-sm mt-3">{item.postContent}</p>
                                <button onClick={() => removeLiked(item._id)} className="absolute bottom-2 right-2 bg-red-300 hover:bg-red-400 px-1 rounded-md ">Remove Like</button>
                            </div>
                        )
                    })}
                    </div>
                )
            }
        </div>
    )
}

export default LikedPost