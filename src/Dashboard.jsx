import React, { useEffect, useState } from 'react'
import { useNavigate,useLocation } from 'react-router-dom'
import Navbar from './component/Navbar'
import likeIcon from './assets/likeIcon.png'

function Dashboard() {

    const Location = useLocation();
    const navigate = useNavigate();
    const [postTitle, setPostTitle] = useState("");
    const [postContent, setPostContent] = useState("");
    const [allUserPost, setAllUserPost] = useState([])
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [userName,setUserName] = useState("");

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
        async function fetchUser() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/fetchUserPosts", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            setUserName(data.userName)
            setAllUserPost(data.message);
        }
        async function fetchProfilePhoto() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/fetchProfilePhoto", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            setProfilePhoto(data.imageUrl)
        }
        checkAuth()
        fetchUser()
        fetchProfilePhoto()
    }, [Location])

    async function handleForm(e) {
        e.preventDefault();
        if (postTitle.trim() === "" || postContent.trim() === "") {
            console.log("invalue post")
            return
        }
        const res = await fetch("https://thoughtlink-backend.onrender.com/createpost", {
            method: "post",
            credentials: 'include',
            headers: {
                'content-type': "application/json"
            },
            body: JSON.stringify({
                postTitle,
                postContent
            })
        })
        const data = await res.json();
        setAllUserPost(data.message);
        setPostTitle("");
        setPostContent("");
    }

    async function likedPost(likedPostId) {
        const res = await fetch("https://thoughtlink-backend.onrender.com/likedpost", {
            method: 'post',
            credentials: "include",
            headers: {
                "content-type": 'application/json'
            },
            body: JSON.stringify({
                likedPostId
            })
        })
        const data = await res.json();
        console.log(data.message)
    }

    return (
        <div className="flex  h-screen w-full overflow-hidden">
            <Navbar />
            <div className="flex-1 flex flex-col overflow-y-auto p-6">
                <div className="flex p-8 gap-6 items-center">
                    <img
                        src={profilePhoto}
                        className='h-20 w-20 cursor-pointer rounded-md'
                    />
                    <h1 className="bg-yellow-200 px-2 rounded-md">hey{" "}
                        <span className="text-red-500">{userName}</span></h1>
                </div>
                <form className="flex flex-col" onSubmit={(e) => { handleForm(e) }} >
                    <input type="text"
                        placeholder="Enter Title"
                        className="bg-gray-100 m-8 w-[70%] outline-none p-2 rounded-md"
                        value={postTitle}
                        onChange={(e) => { setPostTitle(e.target.value) }}
                    />
                    <textarea type="text"
                        placeholder='Enter Post Content'
                        className="bg-gray-100 ml-8 w-[70%] outline-none p-4 h-32 rounded-md"
                        value={postContent}
                        onChange={(e) => { setPostContent(e.target.value) }}
                    />
                    <button type='submit'
                        className="w-25 bg-blue-300 hover:bg-blue-400 m-8 outline-none px-2 rounded-md ">
                        Create Post
                    </button>
                </form>
                <div className='w-full grid grid-cols-3 gap-4 p-6'>
                    {[...allUserPost].reverse().map((item, index) => {
                        return (
                            <div key={index} className="relative border p-2 w-full h-52 rounded-md overflow-y-auto">
                                <h3 className="text-blue-500 font-bold">{item.postTitle}</h3>
                                <p className="text-sm">{item.postContent}</p>
                                <img
                                    onClick={() => { likedPost(item._id) }}
                                    src={likeIcon}
                                    alt="Liked"
                                    className="h-8 cursor-pointer"
                                />
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Dashboard