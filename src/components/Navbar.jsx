import { PlantPot, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50">
        <section className="mx-auto flex items-center justify-between pt-10 max-w-[1620px] w-full px-15">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-5">
            <PlantPot color="#00ff4f" size={40} />
            <p className="text-white font-black text-[28px] opacity-75">
              Planto.
            </p>
          </Link>

          {/* Navigation */}
          <ul className="flex items-center gap-15">
            <li>
              <button
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
                className="text-white font-medium text-2xl opacity-75"
              >
                Home
              </button>
            </li>
            <li>
              <a href="#plants" className="text-white text-2xl opacity-75">
                Plants Type
              </a>
            </li>
            <li>
              <a href="#review" className="text-white text-2xl opacity-75">
                More
              </a>
            </li>
            <li>
              <a href="#footer" className="text-white text-2xl opacity-75">
                Contact
              </a>
            </li>
          </ul>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-white hover:text-green-400 transition duration-300"
          >
            <ShoppingBag size={30} />

            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </section>
      </header>

      <div className="h-[100px]"></div>
    </>
  );
}

export default Navbar;
