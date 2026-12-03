import { ShoppingBag, Check } from "lucide-react";
import { useDispatch } from "react-redux";
import { useState } from "react";

import data from "../data/data.json";
import { addToCart } from "../features/cartSlice";

function Selling() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState([]);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));

    setAddedItems((prev) => [...prev, plant.id]);

    setTimeout(() => {
      setAddedItems((prev) => prev.filter((id) => id !== plant.id));
    }, 1000);
  };

  return (
    <section
      id="plants"
      className="pt-20 pb-32 flex flex-col items-center scroll-mt-24"
    >
      {/* Heading */}
      <h1
        className="
          relative inline-block text-center text-white
          font-semibold text-4xl md:text-[55px]
          py-10 px-12 leading-none mb-32

          before:content-[''] before:absolute before:top-0 before:right-0
          before:w-20 before:h-20
          before:border-t-[5px] before:border-r-[5px]
          before:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
          before:[border-image-slice:1]

          after:content-[''] after:absolute after:bottom-0 after:left-0
          after:w-20 after:h-20
          after:border-b-[5px] after:border-l-[5px]
          after:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
          after:[border-image-slice:1]
        "
      >
        Our Top Selling
      </h1>

      {/* Products Grid */}
      <div
        className="
          w-full max-w-[1450px] px-8
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-x-10 gap-y-32
          justify-items-center
        "
      >
        {data.map((plant) => {
          const isAdded = addedItems.includes(plant.id);

          return (
            <div
              key={plant.id}
              className="
                relative w-full max-w-105 h-132.5
                rounded-[3.5rem]

                border border-white/20
                bg-white/6
                backdrop-blur-xl
                mt-10
                shadow-[0_15px_40px_rgba(0,0,0,0.15)]

                flex flex-col
                px-10 pt-72.5 pb-10

                transition-all duration-300
                hover:-translate-y-2
                hover:border-white/40
              "
            >
              {/* Plant Image */}
              <img
                src={plant.image}
                alt={plant.title}
                className="
                  absolute
                  w-90 h-90
                  max-w-[95%]
                  object-contain

                  -top-15
                  left-1/2 -translate-x-1/2
                  scale-170

                  pointer-events-none
                "
              />

              {/* Plant Title */}
              <h2
                className="
                  text-white
                  text-[30px]
                  font-normal
                  leading-tight
                  mb-5
                "
              >
                {plant.title}
              </h2>

              {/* Description */}
              <p
                className="
                  text-white/65
                  text-xl
                  font-normal
                  leading-snug
                  line-clamp-2
                "
              >
                {plant.description}
              </p>

              {/* Price & Cart */}
              <div className="flex items-center justify-between mt-auto">
                <p
                  className="
                  text-white
                  text-[32px]
                  font-semibold
                  leading-none
                "
                >
                  {plant.price}$
                </p>

                <button
                  onClick={() => handleAddToCart(plant)}
                  className={`
                    w-16.25 h-16.25
                    flex items-center justify-center

                    rounded-2xl
                    border
                    transition-all duration-300
                    cursor-pointer

                    ${
                      isAdded
                        ? "border-green-400 bg-green-400/20 text-green-400 scale-110"
                        : "border-white/40 text-white hover:border-green-400 hover:bg-green-400/10 hover:text-green-400 hover:scale-110"
                    }
                  `}
                >
                  {isAdded ? <Check size={30} /> : <ShoppingBag size={30} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Selling;
