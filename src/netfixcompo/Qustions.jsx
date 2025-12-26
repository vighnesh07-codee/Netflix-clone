import React, { useState } from "react"

const faqs = [
  "What is Netflix?",
  "How much does Netflix cost?",
  "Where can I watch?",
  "How do I cancel?",
  "What can I watch on Netflix?",
  "Is Netflix good for kids?",
]

const FAQ = () => {
  const [open, setOpen] = useState(null)

  return (
    <section className="bg-black text-white px-16 py-14">
      <h2 className="text-3xl font-semibold mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-2">
        {faqs.map((q, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="
                w-full flex justify-between items-center
                bg-[#2d2d2d] px-6 py-5
                text-left text-lg font-medium
                hover:bg-[#3a3a3a] transition
              "
            >
              {q}
              <span className="text-2xl">
                {open === i ? "×" : "+"}
              </span>
            </button>

            {open === i && (
              <div className="bg-[#2d2d2d] px-6 py-5 text-gray-300 text-base border-t border-black">
                Netflix is a streaming service that offers a wide variety of TV shows,
                movies, anime, documentaries, and more.
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQ
