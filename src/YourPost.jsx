import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'

function YourPost() {

    const [oneUserPosts, setOneUserPosts] = useState([]);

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
        async function userFetchPost() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/oneuserposts", {
                method: "post",
                credentials: "include"
            })
            const data = await res.json();
            const oneUserPostsData = data.message;
            setOneUserPosts(oneUserPostsData);
        }
        checkAuth()
        userFetchPost()
    }, [])

    async function deletePost(postId) {
        const res = await fetch("https://thoughtlink-backend.onrender.com/deletepost", {
            method: 'post',
            credentials: 'include',
            headers: {
                'content-type': "application/json"
            },
            body: JSON.stringify({
                postId
            })
        })
        const data = await res.json()
        setOneUserPosts(data.message)
        console.log(data.message)
    }

    const navigate = useNavigate();

    return (
        <div className="flex h-screen overflow-hidden">
            <Navbar />
            {oneUserPosts.length === 0 ? (
                <div className="h-full w-full flex justify-center items-center">
                    <h1 className="bg-orange-200 p-5 rounded-md">You have not create any post</h1>
                </div>
            ) : (
                <div className="w-full grid grid-cols-3 p-8 gap-6 rounded-md overflow-y-auto">
                    {[...oneUserPosts].reverse().map((item, index) => {
                        return (
                            <div key={index} className="relative flex-1 border p-2 w-full h-52 rounded-md overflow-y-auto">
                                <h3 className="text-blue-500 text-underline font-bold">{item.postTitle}</h3>
                                <p className="text-sm mt-3">{item.postContent}</p>
                                <button onClick={() => deletePost(item._id)} className="absolute bottom-2 right-2 bg-red-300 hover:bg-red-400 px-1 rounded-md ">Delete Post</button>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default YourPost