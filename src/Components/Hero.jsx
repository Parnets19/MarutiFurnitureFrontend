import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  const [images] = useState([
    "https://media.gettyimages.com/id/1499019570/photo/roof-garden.jpg?s=612x612&w=0&k=20&c=RZgcJAPvFJpWCnPofWSdLbypePbPvqPB46vnU3bBnYQ=",
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80",
    "https://media.istockphoto.com/id/2193365810/photo/new-construction-homes-orlando-florida-developing-neighborhood-four-houses.jpg?s=612x612&w=0&k=20&c=yhVmfGye1h9InSuvZ6A-9__OoxL4Qw_YXtQzmB6kid4=",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80",
    "https://media.gettyimages.com/id/508184291/photo/office-buildings-in-financial-district-la-defense-paris-france.jpg?s=612x612&w=0&k=20&c=xDSwMmBPlTurnYc44-EB9-CXnbC-2HsWICM7Gtl0Gm4=",
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <section
      id="home"
      className="relative h-[50vh] sm:h-[65vh] md:h-[75vh] flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Images Stack */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${img})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 bg-black/40 p-2 sm:p-3 rounded-full hover:bg-black/60 transition z-20"
      >
        <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
      </button>

      <button
        onClick={nextImage}
        className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 bg-black/40 p-2 sm:p-3 rounded-full hover:bg-black/60 transition z-20"
      >
        <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex space-x-1 sm:space-x-2 z-20">
        {images.map((_, index) => (
          <span
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentIndex ? "bg-yellow-500 scale-125" : "bg-white/60"
            }`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
