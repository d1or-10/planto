import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { ChevronLeft, ChevronRight } from "lucide-react";

const plants = [
  {
    id: 1,
    title: "We Have Small And Best O2 Plants Collection’s",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    description2:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    image: "/images/plantS_1.png",
  },
  {
    id: 2,
    title: "Bring Nature Into Your Beautiful Home",
    description:
      "Discover our amazing collection of indoor plants and make your living space more beautiful.",
    description2:
      "Fresh plants bring positive energy and create a peaceful atmosphere in every corner of your home.",
    image: "/images/plantS_2.png",
  },
  {
    id: 3,
    title: "Make Your Space Green And Beautiful",
    description:
      "Find the perfect green companion for your home with our exclusive plant collection.",
    description2:
      "Our plants are carefully selected to bring freshness, beauty and natural elegance to your interior.",
    image: "/images/plantS_3.png",
  },
  {
    id: 4,
    title: "Explore Our Amazing Plant Collection",
    description:
      "Create your own little green paradise with our beautiful indoor plants.",
    description2:
      "Choose your favorite plants and give your home a fresh and natural look.",
    image: "/images/plantS_4.png",
  },
];

function BestPlants() {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full py-16 md:py-20 px-5 md:px-12">
      {/* Heading */}
      <h1
        className="
        relative w-fit mx-auto mb-28
        text-white text-3xl md:text-[34px]
        font-semibold px-8 py-5

        before:content-[''] before:absolute
        before:top-0 before:right-0
        before:w-10 before:h-10
        before:border-t-2 before:border-r-2
        before:border-[#55B000]

        after:content-[''] after:absolute
        after:bottom-0 after:left-0
        after:w-10 after:h-10
        after:border-b-2 after:border-l-2
        after:border-[#55B000]
      "
      >
        Our Best 02
      </h1>

      {/* Carousel */}
      <div className="max-w-[1250px] mx-auto">
        <Swiper
          modules={[Autoplay]}
          onSwiper={setSwiper}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          speed={800}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
        >
          {plants.map((plant) => (
            <SwiperSlide key={plant.id} className="!h-auto">
              {/* Card */}
              <div
                className="
                 w-full min-h-[390px]
                grid grid-cols-1 md:grid-cols-2
                items-center

                rounded-[2.5rem]
                border border-white/20
                bg-white/[0.06]
                backdrop-blur-xl

                px-7 md:px-10
                py-8 md:py-9

                overflow-visible
                relative
              "
              >
                {/* Plant Image */}
                <div
                  className="
                relative flex items-center justify-center
                h-[260px] md:h-[350px]
                overflow-visible
                z-0
            "
                >
                  <img
                    src={plant.image}
                    alt={plant.title}
                    className="
                absolute
                w-full h-full
                object-contain
                scale-150
                left-0
                z-0
                drop-shadow-2xl
                pointer-events-none
                top-13
                "
                  />
                </div>

                {/* Content */}
                <div
                  className="
                    relative z-10
                    flex flex-col justify-center
                    text-white
                    md:pl-5
                    gap-5
                    py-4
                "
                >
                  <h2
                    className="
                    text-xl md:text-[23px]
                    font-semibold leading-tight
                  "
                  >
                    {plant.title}
                  </h2>

                  <p
                    className="
                    text-white/65
                    text-sm md:text-base
                    font-medium leading-snug
                  "
                  >
                    {plant.description}
                  </p>

                  <p
                    className="
                    text-white/65
                    text-sm md:text-base
                    font-medium leading-snug
                  "
                  >
                    {plant.description2}
                  </p>

                  {/* Explore & Navigation */}
                  <div
                    className="
                    flex items-center justify-between
                    flex-wrap gap-4 mt-1
                  "
                  >
                    <button
                      className="
                      px-8 py-2
                      rounded-lg
                      border border-white/50
                      text-white/80
                      hover:bg-white hover:text-black
                      transition-all duration-300
                      cursor-pointer
                    "
                    >
                      Explore
                    </button>

                    <div className="flex items-center gap-5">
                      <button
                        onClick={() => swiper?.slidePrev()}
                        className="
                          text-white/50
                          hover:text-[#55B000]
                          transition cursor-pointer
                        "
                      >
                        <ChevronLeft size={23} />
                      </button>

                      <span
                        className="
                        text-white/80 text-xs
                        font-medium whitespace-nowrap
                      "
                      >
                        {String(activeIndex + 1).padStart(2, "0")}/
                        {String(plants.length).padStart(2, "0")}
                      </span>

                      <button
                        onClick={() => swiper?.slideNext()}
                        className="
                          text-white/50
                          hover:text-[#55B000]
                          transition cursor-pointer
                        "
                      >
                        <ChevronRight size={23} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination */}
        <div
          className="
          flex items-center justify-center
          gap-3 mt-12
        "
        >
          {plants.map((plant, index) => (
            <button
              key={plant.id}
              onClick={() => swiper?.slideToLoop(index)}
              className={`
                h-2.5 rounded-full
                transition-all duration-300
                cursor-pointer

                ${
                  activeIndex === index
                    ? "w-8 bg-white"
                    : "w-2.5 bg-white/40 hover:bg-[#55B000]"
                }
              `}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestPlants;
