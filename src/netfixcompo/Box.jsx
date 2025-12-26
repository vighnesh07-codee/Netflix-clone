import React from 'react'

const Box = () => {
    const features = [
  {
    title: "Enjoy on your TV",
    desc:
      "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    icon: "📺",
  },
  {
    title: "Download your shows to watch offline",
    desc:
      "Save your favourites easily and always have something to watch.",
    icon: "⬇️",
  },
  {
    title: "Watch everywhere",
    desc:
      "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    icon: "🚀",
  },
  {
    title: "Create profiles for kids",
    desc:
      "Send kids on adventures with their favourite characters in a space made just for them.",
    icon: "🙂",
  },
]
  return (
    <section className="bg-black text-white pt-2 py-70">
      <h2 className="text-3xl font-semibold mb-10">
        More reasons to join
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, i) => (
          <div
            key={i}
            className="
              relative h-[320px] rounded-2xl p-6
              bg-gradient-to-br from-[#1a1f4a] via-[#1b1232] to-black
              shadow-[0_0_40px_rgba(80,0,120,0.35)]
            "
          >
            <h3 className="text-xl font-semibold mb-3">
              {item.title}
            </h3>

            <p className="text-gray-300 text-sm leading-relaxed">
              {item.desc}
            </p>

            {/* Icon */}
            <div className="absolute bottom-5 right-5 text-4xl">
              {item.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Box
