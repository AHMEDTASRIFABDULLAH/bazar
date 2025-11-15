import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

export default function AnimeCard() {
  return (
    <div className="bg-[#090A28] text-white border border-gray-700 rounded-xl p-6 max-w-[250px] shadow-lg flex flex-col justify-between relative">
      {/* Quote icon at the top-left */}
      <FaQuoteLeft className="text-gray-500 text-2xl mb-2" />

      {/* Review text */}
      <p className="text-sm mb-4">
        Anime storytelling at its finest! Beautiful animation, engaging plot,
        and memorable characters.
          Anime storytelling at its finest! Beautiful animation, engaging plot,
        and memorable characters.
          Anime storytelling at its finest! Beautiful animation, engaging plot,
        and memorable characters.
      </p>

      {/* Quote icon at the bottom-right */}
      

      {/* Reviewer info */}
    <div className="flex items-center justify-between">
          <div className="flex flex-col">
        <h2 className="font-semibold text-lg">Allan W. Richards</h2>
        <span className="text-gray-400 text-sm">Caldwell</span>
      </div>
      <FaQuoteRight className="text-gray-500 text-2xl self-end mb-4" />
    </div>
    </div>
  );
}
