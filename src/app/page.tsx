'use client'
import React, { useState } from 'react'

const page = () => {
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div><figure className="flex flex-col items-center text-center
 w-full min-h-screen bg-slate-100 bg-[url('/9.heic')] bg-cover bg-center rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-42 h-42 rounded-full object-cover mb-6" src="/az.heic" alt="" width="384" height="512"/>
   <h2 className="text-2xl font-bold text-black mt-2">A...Z</h2>
   <p className="text-lg text-slate-200">AI Expert</p>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-EXTRALARGE">
        “Our AI-powered application is designed to make advanced technology accessible to everyone — completely free of cost. This platform allows users to write and execute AI-related code, convert images into videos, generate images from text prompts, and transform text into natural-sounding voice.

Built with a focus on simplicity, performance, and innovation, our app brings multiple AI tools together in one place, enabling creators, developers, and learners to turn ideas into reality without technical barriers or hidden fees.

We are continuously improving and expanding our features to deliver a powerful, user-friendly AI experience for the future”
      </p>
    </blockquote>
    <button
  onClick={() => setShowLogin(true)}
  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
  Login
</button>
{showLogin && (
  <div className="mt-6 bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
    
    <h3 className="text-xl font-bold mb-4 text-black text-center">
      Login
    </h3>

    <input
      type="text"
      placeholder="Email or Username"
      className="w-full mb-3 px-4 py-2 border rounded-lg"
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full mb-4 px-4 py-2 border rounded-lg"
    />

    <button
      className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
    >
      Login
    </button>

    {/* Social Login */}
    <div className="mt-4 space-y-2">
      <button className="w-full py-2 bg-red-500 text-white rounded-lg">
        Continue with Google
      </button>

      <button className="w-full py-2 bg-blue-800 text-white rounded-lg">
        Continue with Facebook
      </button>
    </div>

  </div>
)}

    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page