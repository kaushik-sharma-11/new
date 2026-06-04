import React from "react";

const MovieCard = ({ image, title, year, rating, desc }) => {
  return (
    <div className="bg-[#04143C] rounded-3xl overflow-hidden border border-gray-800 hover:scale-[1.02] duration-300">
      
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover"
        />

        {/* Rating */}
        <div className="absolute top-4 left-4 bg-black/70 px-3 py-1 rounded-full text-sm">
          ⭐ {rating}
        </div>

        {/* Save Button */}
        <button className="absolute top-4 right-4 bg-black/70 px-4 py-1 rounded-full text-sm">
          ♡ Save
        </button>
      </div>

      <div className="p-5">
        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>

        <p className="text-gray-400 mt-2">
          {year}
        </p>

        <p className="text-gray-300 mt-4 line-clamp-3">
          {desc}
        </p>
      </div>

    </div>
  );
};

export default MovieCard;