import React from "react"

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 px-16 py-12 text-sm">
      <p className="mb-6">
        Questions? Call <span className="underline">000-800-919-1743</span>
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          "FAQ",
          "Help Centre",
          "Account",
          "Media Centre",
          "Investor Relations",
          "Jobs",
          "Ways to Watch",
          "Terms of Use",
          "Privacy",
          "Cookie Preferences",
          "Corporate Information",
          "Contact Us",
          "Speed Test",
          "Legal Notices",
          "Only on Netflix",
        ].map((item, i) => (
          <a key={i} href="#" className="hover:underline">
            {item}
          </a>
        ))}
      </div>

      <p className="mt-8">Netflix India</p>
    </footer>
  )
}

export default Footer
