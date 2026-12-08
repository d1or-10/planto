
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

import plant_2 from "../assets/plant_2.png";
import plant_3 from "../assets/plant_3.png";

import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

function Trend() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState([]);

  const plants = [
    {
      id: 101,
      title: "For Small Decs Ai Plat",
      price: 599,
      image: plant_2,
      description: "Beautiful decorative plant for your home.",
    },
    {
      id: 102,
      title: "For Fresh Decs Ai Plat",
      price: 579,
      image: plant_3,
      description: "Fresh decorative plant for your home.",
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));

    setAddedItems((prev) => [...prev, plant.id]);

    setTimeout(() => {
      setAddedItems((prev) =>
        prev.filter((id) => id !== plant.id)
      );
    }, 1000);
  };

  return (
    <section className="mt-30 px-15 py-15 flex items-center flex-col">

      <h1
        className="
          relative inline-block text-center text-white font-semibold
          text-[55px] py-10 px-12 leading-none tracking-normal mb-20

          before:content-[''] before:absolute before:top-0 before:right-0
          before:w-20 before:h-20 before:border-t-[5px] before:border-r-[5px]
          before:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
          before:[border-image-slice:1]

          after:content-[''] after:absolute after:bottom-0 after:left-0
          after:w-20 after:h-20 after:border-b-[5px] after:border-l-[5px]
          after:[border-image-source:linear-gradient(136.03deg,#55B000_-1.83%,rgba(255,255,255,0.156606)_49.18%,#50790B_100%)]
          after:[border-image-slice:1]
          before:rounded-tl-[23px] before:rounded-tr-[23px]
          after:rounded-bl-[23px] after:rounded-br-[23px]
        "
      >
        Our trendy Plants
      </h1>

      {/* First Plant */}
      <div className="mx-15 h-131.5 flex py-15 items-center justify-between mt-15 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5">

        <img src={plant_2} alt="" />

        <div className="flex items-start justify-center flex-col gap-5 text-white">

          <h3 className="font-semibold text-[38px] leading-none tracking-normal">
            For Small Decs Ai Plat
          </h3>

          <p className="font-semibold text-xl leading-none tracking-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem ut
            voluptates ipsum praesentium veniam similique. In natus possimus
            minima inventore!
          </p>

          <h3 className="font-semibold text-[38px] leading-none tracking-normal">
            Rs. 599/-
          </h3>

          <div className="flex items-center justify-center gap-10">

            <button className="w-50 mt-10 font-normal text-[28px] leading-none tracking-normal py-3 border-2 text-white rounded-xl opacity-75 hover:bg-white hover:text-black hover:opacity-100 transition-all duration-300">
              <a href="#plants">Explore</a>
            </button>

            <button
              onClick={() => handleAddToCart(plants[0])}
              className="flex items-center justify-center pt-8 hover:text-green-400 transition-all duration-300"
            >
              {addedItems.includes(101) ? (
                <Check size={45} className="text-green-400" />
              ) : (
                <ShoppingBag size={45} />
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Second Plant */}
      <div className="mx-15 h-131.5 flex py-15 items-center justify-between mt-25 relative rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] p-12.5">

        <div className="flex items-start justify-center flex-col gap-5 text-white">

          <h3 className="font-semibold text-[38px] leading-none tracking-normal">
            For Fresh Decs Ai Plat
          </h3>

          <p className="font-semibold text-xl leading-none tracking-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem ut
            voluptates ipsum praesentium veniam similique. In natus possimus
            minima inventore!
          </p>

          <h3 className="font-semibold text-[38px] leading-none tracking-normal">
            Rs. 579/-
          </h3>

          <div className="flex items-center justify-center gap-10">

            <button className="w-50 mt-10 font-normal text-[28px] leading-none tracking-normal py-3 border-2 text-white rounded-xl opacity-75 hover:bg-white hover:text-black hover:opacity-100 transition-all duration-300">
              <a href="#plants">Explore</a>
            </button>

            <button
              onClick={() => handleAddToCart(plants[1])}
              className="flex items-center justify-center pt-8 hover:text-green-400 transition-all duration-300"
            >
              {addedItems.includes(102) ? (
                <Check size={45} className="text-green-400" />
              ) : (
                <ShoppingBag size={45} />
              )}
            </button>

          </div>
        </div>

        <img src={plant_3} alt="" />

      </div>
    </section>
  );
}

export default Trend;
