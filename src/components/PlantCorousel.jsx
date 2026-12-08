
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleChevronRight } from "lucide-react";
import IconButton from "@mui/material/IconButton";



const plants = [
  {
    id: 1,
    image: "./images/plantS_1.png",
    category: "Trendy House Plant",
    name: "Calathea plant",
  },
  {
    id: 2,
    image: "./images/plantS_2.png",
    category: "Beautiful Indoor Plant",
    name: "Monstera plant",
  },
  {
    id: 3,
    image: "./images/plantS_3.png",
    category: "Popular House Plant",
    name: "Ficus plant",
  },
];

function PlantCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % plants.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const activePlant = plants[activeIndex];

  return (
    <div className="relative w-86.5 h-128 rounded-[3.5rem] border border-white/20 bg-white/6 backdrop-blur-md overflow-hidden">

      {/* Plant Image */}
      <div className="absolute top-0 left-0 w-full h-72 z-10">
        <AnimatePresence mode="wait">
          <motion.img
            key={activePlant.id}
            src={activePlant.image}
            alt={activePlant.name}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute w-200 h-72 object-contain  left-1/2 -translate-x-1/2 pointer-events-none"
          />
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="absolute bottom-14 left-12 right-6 text-white z-20 opacity-75">

        <AnimatePresence mode="wait">
          <motion.div
            key={activePlant.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-['Inter'] text-base text-white/70 mb-3">
              {activePlant.category}
            </p>

            <div className="flex items-center justify-between mb-4">
              <h2 className="font-['Inter'] font-medium text-2xl leading-none">
                {activePlant.name}
              </h2>

              <CircleChevronRight color="#ffffff" />
            </div>

            <button className="border border-white/80 rounded-xl px-8 py-2 text-xl hover:bg-white hover:text-black transition-all duration-300">
            <a href="#plants">Buy Now</a>
             
            </button>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* MUI Slider Dots */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-1 z-30">
        {plants.map((plant, index) => (
          <IconButton
            key={plant.id}
            onClick={() => setActiveIndex(index)}
            disableRipple
            sx={{
              padding: "6px",
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            <motion.span
              animate={{
                width: activeIndex === index ? 20 : 5,
                backgroundColor:
                  activeIndex === index ? "#ffffff" : "#ffffff80",
              }}
              transition={{ duration: 0.3 }}
              style={{
                height: 4,
                borderRadius: 10,
                display: "block",
              }}
            />
          </IconButton>
        ))}
      </div>

    </div>
  );
}

export default PlantCarousel;
