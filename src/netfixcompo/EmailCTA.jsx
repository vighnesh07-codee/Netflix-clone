import React from "react"

const EmailCTA = () => {
  return (
    <div className="bg-black text-white text-center py-12">
      <p className="mb-4 text-lg">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className="flex justify-center gap-3">
        <input
          type="email"
          placeholder="Email address"
          className="
            w-[350px] px-4 py-3 rounded
            bg-[#111] border border-gray-600
            text-white outline-none
          "
        />

        <button
          className="
            bg-red-600 hover:bg-red-700
            px-6 py-3 rounded
            text-lg font-semibold
          "
        >
          Get Started →
        </button>
      </div>
    </div>
  )
}

export default EmailCTA
