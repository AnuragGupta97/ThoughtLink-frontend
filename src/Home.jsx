import React from 'react'
import Header from './component/Header'

function Home() {
    return (
        <div className="min-h-screen bg-orange-50">
            <Header />

            <div className="flex items-center justify-center p-16 mt-10">
                <div className="bg-white rounded-2xl shadow-xl px-8 py-6">
                    <h1 className="text-2xl font-semibold text-gray-800 text-center">
                        Welcome to a place where ideas come to life.
                        Our platform allows you to create your own posts,
                        explore content shared by others, and like the posts you love. 
                        With a secure login and signup system, your profile and activity stay safe and personalized.
                    </h1>
                </div>
            </div>
        </div>
    )
}

export default Home
