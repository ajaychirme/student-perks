import React from "react"

const RufusButton = ({ label = "Ask Rufus", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        inline-flex items-center gap-2
        px-5 py-2.5 rounded-full text-white font-semibold
        bg-gradient-to-r from-[#e00099] to-[#b2007a]
        shadow-md hover:shadow-lg
        transition-all duration-300 animate-pulse-slow
      "
    >
      {label}
    </button>
  )
}

export default RufusButton
