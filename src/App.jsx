import React from "react"
import bgImage from "./assets/IN-en-20251222-TRIFECTA-perspective_a882efaa-75c8-4143-9dc1-4f9932a791ac_small.jpg"
import logo from "./assets/netflix-logo-png-2562.png"

import Email from "./netfixcompo/Email"
import Scroll from "./netfixcompo/Scroll"
import Box from "./netfixcompo/Box"
import FAQ from "./netfixcompo/Qustions"
import EmailCTA from "./netfixcompo/EmailCTA"
import Footer from "./netfixcompo/Footer"

const App = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* header */}
        <header className="relative z-10 flex justify-between items-center px-20 pt-6">
          <img src={logo} alt="Netflix" className="h-14" />

          <div className="flex gap-4">
            <button className="border border-gray-400 text-white px-4 py-1 rounded">
              English
            </button>
            <button className="bg-red-600 px-4 py-1 rounded text-white font-medium">
              Sign In
            </button>
          </div>
        </header>

        {/* hero content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-6xl font-extrabold">
            Unlimited movies,
          </h1>
          <h1 className="text-6xl font-extrabold mt-2">
            shows, and more
          </h1>

          <p className="text-xl font-medium mt-6">
            Starts at Free. Cancel at any time.
          </p>

          <div className="mt-6 w-full flex justify-center">
            <Email />
          </div>
        </div>
      </section>

      {/* ================= TRENDING / SCROLL ================= */}
      <section className="bg-black py-16">
        <Scroll />
      </section>

      {/* ================= MORE REASONS / BOX ================= */}
      <section className="bg-black py-16">
        <div className="flex justify-center gap-4 flex-wrap">
          <Box />
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-black py-20">
        <FAQ />
      </section>

      {/* ================= EMAIL CTA ================= */}
      <section className="bg-black py-12">
        <EmailCTA />
      </section>

      {/* ================= FOOTER ================= */}
      <Footer />
    </>
  )
}

export default App
