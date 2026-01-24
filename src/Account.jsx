import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/Navbar'

function Account() {
    const navigate = useNavigate()

    const [comesFromBackendPhoto, setComesFromBackendPhoto] = useState(null)
    const [sendToBackendPhoto, setSendToBackendPhoto] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function checkAuth() {
            const res = await fetch("https://thoughtlink-backend.onrender.com/checkAuth", {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json()
            if (data.message === "invalid user") {
                navigate('/login')
            }
        }

        async function fetchProfilePhoto() {
            const res = await fetch('https://thoughtlink-backend.onrender.com/fetchProfilePhoto', {
                method: 'post',
                credentials: 'include'
            })
            const data = await res.json()
            setComesFromBackendPhoto(`${data.imageUrl}?t=${Date.now()}`)
        }

        checkAuth()
        fetchProfilePhoto()
    }, [])

    function handleFileChange(e) {
        const file = e.target.files[0]
        if (!file) return

        const sizeInMB = file.size / 1024 / 1024
        if (sizeInMB > 5) {
            alert("Please upload image under 5MB")
            e.target.value = null
            return
        }

        // store file for backend
        setSendToBackendPhoto(file)

    }

    async function uploadPhoto(e) {
        e.preventDefault()
        if (!sendToBackendPhoto) return

        const formData = new FormData()
        formData.append('userPhoto', sendToBackendPhoto)

        try {
            setLoading(true)

            const res = await fetch('https://thoughtlink-backend.onrender.com/uploadphoto', {
                method: 'post',
                credentials: 'include',
                body: formData
            })

            const data = await res.json()
            setComesFromBackendPhoto(`${data.imageUrl}?t=${Date.now()}`)
            setSendToBackendPhoto(null)
        } catch (err) {
            console.error(err)
            alert("Image upload failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen">
            <Navbar />

            <div className="flex flex-col flex-1 justify-center items-center">
                <img
                    src={comesFromBackendPhoto}
                    className="h-1/2 w-1/3 cursor-pointer rounded-md object-cover"
                    alt="profile"
                />

                <form
                    onSubmit={uploadPhoto}
                    className="flex flex-col justify-center items-center mt-4"
                >
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="bg-blue-200 hover:bg-blue-300 px-2 rounded-md"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className={`mt-4 rounded-md px-3 py-1 ${
                            loading
                                ? 'bg-gray-300 cursor-not-allowed'
                                : 'bg-blue-200 hover:bg-blue-300'
                        }`}
                    >
                        Upload Photo
                    </button>
                </form>
            </div>

            {/* LOADING POPUP */}
            {loading && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white px-6 py-4 rounded-md shadow-lg text-lg font-semibold">
                        ⏳ Uploading image...
                    </div>
                </div>
            )}
        </div>
    )
}

export default Account