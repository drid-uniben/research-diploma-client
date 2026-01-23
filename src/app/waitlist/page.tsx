"use client"

import { motion, easeOut } from "framer-motion" 
import Image from "next/image"

export default function WaitlistPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
  }

  return (
    <main className="min-h-screen w-full bg-[url('/hero-image.png')] bg-no-repeat bg-cover bg-center flex flex-col">
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-[#FBEFFFB2]/40"></div>

      {/* Top nav with logo */}
      <nav className="relative z-10 px-6 flex justify-center md:justify-start shadow-2xl bg-white/70 backdrop-blur">
  <Image
    src="/logo-headerr.png"
    alt="LMS Logo"
    width={200}
    height={80}
    className="object-contain md:w-3/20 w-1/2"
    priority
  />
</nav>

      {/* Centered content */}
      <div className="relative z-10 flex-grow flex items-center justify-center px-4 md:px-6 lg:px-8 py-2">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="lg:w-3/4 bg-white/85 backdrop-blur-sm rounded-3xl py-6 px-6 w-full md:py-12 md:px-10 lg:px-15 shadow-2xl flex flex-col md:flex-row gap-12"
        >
          {/* Left: Text content */}
          <motion.div variants={fadeUp} className="md:w-1/2 gap-y-6 flex flex-col justify-center text-center md:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
              Research Diploma
            </h1>
            <p className="text-gray-700 lg:text-xl mb-4">
              Join the waitlist to be among the first to access our learning platform.
            </p>
            <p className="text-gray-600 lg:text-lg text-sm sm:text-base leading-relaxed">
              Sign up now to get early access to courses, tutorials, and learning resources designed to help you <strong>learn efficiently</strong> and <strong>advance your skills</strong>.  
              <br /><br />
              Once you join, you&apos;ll receive updates, early invitations, and exclusive tips to make the most of our LMS when it goes live!
            </p>
          </motion.div>

          {/* Right: Form */}
          <motion.form variants={fadeUp} className="md:w-1/2 text-black flex flex-col justify-center border-4 rounded-xl p-8 border-[#FBEFFFB2] space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#690069]"
            />
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#690069]"
            />
            <button
              type="submit"
              className="w-full bg-[#800080] text-white rounded-lg py-3 font-medium text-sm hover:bg-[#690069] transition"
            >
              Join the waitlist!
            </button>

            {/* Back button below submit */}
            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full border border-[#800080] text-[#800080] rounded-lg py-3 font-medium text-sm hover:bg-[#690069]/20 transition"
            >
              ← Back
            </button>
          </motion.form>
        </motion.div>
      </div>
    </main>
  )
}