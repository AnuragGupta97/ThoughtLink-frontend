import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'

function Account() {
    useEffect(() => {
        async function checkAuth() {
            const res = await fetch("http://localhost:3001/checkAuth", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            if (data.message === "invalid user") {
                navigate('/login')
            }
        }
        async function fetchProfilePhoto() {
            const res = await fetch('http://localhost:3001/fetchProfilePhoto', {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json();
            setComesFromBackendPhoto(data.imageUrl)
        }
        checkAuth()
        fetchProfilePhoto()
    }, [])

    const [comesFromBackendPhoto,setComesFromBackendPhoto] = useState(null)
    const [sendToBackendPhoto,setSendToBackendPhoto] = useState(null)

    async function uploadPhoto(e) {
        e.preventDefault();

        if(!sendToBackendPhoto)return;

        const formData = new FormData();
        formData.append('userPhoto',sendToBackendPhoto);

        const res = await fetch('http://localhost:3001/uploadphoto', {
            method: 'post',
            credentials: 'include',
            body:formData
        })
        const data = await res.json();
        console.log(data.imageUrl)
        setComesFromBackendPhoto(data.imageUrl)

        setSendToBackendPhoto(null)
    }

    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen">
            <Navbar />
            <div className="flex flex-col flex-1 justify-center items-center">
                <img
                    src={comesFromBackendPhoto}
                    className="h-1/2 w-1/3 cursor-pointer rounded-md"
                />
                <form 
                    onSubmit={(e)=>{uploadPhoto(e)}}
                    className="flex flex-col justify-center items-center mt-4">
                    <input
                        type='file'
                        onChange={(e) => { setSendToBackendPhoto(e.target.files[0]) }}
                        className="bg-blue-200 hover:bg-blue-300 px-2 rounded-md max-w-51"
                    />
                    <button
                        tupe='submit'
                        className='bg-blue-200 hover:bg-blue-300 mt-4 rounded-md max-w-29 px-2'>upload-Photo</button>
                </form>
            </div>
        </div>
    )
}

export default Account