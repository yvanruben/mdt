import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import tea1 from "/src/assets/high-tea-mod1.jpg";
import tea2 from "/src/assets/high tea mod2.png";
import tea3 from "/src/assets/high-tea-mod3.jpg";

export default function Gallery() {
  const images = [tea1, tea2, tea3];

  const settings = {
    dots: true,                 // Pagination dots
    infinite: true,             // Infinite loop
    speed: 600,                 // Slide transition speed
    slidesToShow: 3,            // Default slides per view
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,        // Auto slide every 2.5s
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="py-16 gallery-section">
      <h2 className="text-3xl text-center font-serif mb-10 text-[#3a2a1a]">
        High Tea Moments
      </h2>

      <div className="max-w-6xl mx-auto px-6">
        <Slider {...settings}>
          {images.map((src, i) => (
            <div key={i} className="px-3">
              <img
                src={src}
                alt={`High Tea ${i}`}
                className="h-64 w-full object-cover rounded-xl shadow-lg select-none"
                draggable="false"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
