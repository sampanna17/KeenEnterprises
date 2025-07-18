import { useState } from "react";

const ImageSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const prev = () => setCurrent((c) => (c === 0 ? total - 1 : c - 1));
  const next = () => setCurrent((c) => (c === total - 1 ? 0 : c + 1));

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-12 animate-fade-in">
      <h3 className="text-2xl md:text-3xl font-bold font-[Playfair Display] mb-6 gradient-text text-center drop-shadow-lg">
        {title}
      </h3>
      <div className="relative overflow-hidden rounded-3xl shadow-green-lg bg-white">
        <img
          src={images[current].src}
          alt={images[current].alt}
          className="w-full h-80 object-cover object-center transition-all duration-700 scale-100 hover:scale-105"
        />
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-emerald-600/80 hover:bg-emerald-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 z-10"
          aria-label="Previous"
        >
          &#8592;
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-emerald-600/80 hover:bg-emerald-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 z-10"
          aria-label="Next"
        >
          &#8594;
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, i) => (
            <span
              key={i}
              className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                i === current ? "bg-emerald-500" : "bg-emerald-200"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
