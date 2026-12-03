
import { Sprout } from "lucide-react";

function Footer() {
  return (
    <footer id="footer" className="w-full bg-[#1F2B19] text-white px-6 md:px-12 py-12 md:py-14">

      <div className="max-w-[1400px] mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">

          {/* Logo & Description */}
          <div className="flex flex-col gap-6">

            <div className="flex items-center gap-3">
              <Sprout size={48} className="text-[#55B000]" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Planto.
              </h2>
            </div>

            <p className="text-white/90 text-base leading-5 max-w-[350px]">
              Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>

          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">

            <h3 className="text-lg font-bold">
              Quick Link’s
            </h3>

            <ul className="flex flex-col gap-3 text-white/90">
              <li>
                <a href="#" className="hover:text-[#55B000] transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#55B000] transition">
                  Type’s Of plant’s
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#55B000] transition">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#55B000] transition">
                  Privacy
                </a>
              </li>
            </ul>

          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">

            <h3 className="text-lg font-bold">
              For Every Update.
            </h3>

            <form className="flex items-center border border-white/80 rounded-md p-1">

              <input
                type="email"
                placeholder="Enter Email"
                className="
                  w-full min-w-0
                  bg-transparent
                  outline-none
                  px-3 py-2
                  text-white
                  placeholder:text-white/60
                  text-sm
                "
              />

              <button
                type="submit"
                className="
                  bg-white text-[#1F2B19]
                  px-3 py-2
                  rounded-md
                  text-xs font-bold
                  whitespace-nowrap
                  hover:bg-[#55B000]
                  transition
                  cursor-pointer
                "
              >
                SUBSCRIBE
              </button>

            </form>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="
          flex flex-col md:flex-row
          items-start md:items-center
          justify-between
          gap-8
          mt-16
        ">

          {/* Social Links */}
          <div className="flex items-center gap-9 font-bold text-base">

            <a href="#" className="hover:text-[#55B000] transition">
              FB
            </a>

            <a href="#" className="hover:text-[#55B000] transition">
              TW
            </a>

            <a href="#" className="hover:text-[#55B000] transition">
              LI
            </a>

          </div>

          {/* Copyright */}
          <p className="text-sm text-white/90">
            planto © all right reserve
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
