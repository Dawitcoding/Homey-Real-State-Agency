import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenu]);
  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="" className="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a href="#Header" className="cursor-pointer hover:text-gray-400">
            Home
          </a>
          <a href="#About" className="cursor-pointer hover:text-gray-400">
            About
          </a>
          <a href="#Projects" className="cursor-pointer hover:text-gray-400">
            Projects
          </a>
          <a href="#Testimonial" className="cursor-pointer hover:text-gray-400">
            Testimonials
          </a>
        </ul>
        <button className="hidden md:block px-8 py-2 rounded-full bg-white">
          Sign up
        </button>
        <img
          src={assets.menu_icon}
          alt=""
          className="md:hidden w-7 cursor-pointer"
          onClick={() => setMobileMenu(true)}
        />
      </div>

      {/* mobile menu */}
      <div
        className={`md:hidden ${
          mobileMenu ? "fixed w-full" : "w-0 h-0"
        }  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            src={assets.cross_icon}
            onClick={() => setMobileMenu(false)}
            alt=""
            className="w-6"
          />
        </div>
        <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
          <a
            href="#Header"
            onClick={() => setMobileMenu(false)}
            className="px-4 py-2 rounded-full inline-block"
          >
            Home
          </a>
          <a
            href="#About"
            onClick={() => setMobileMenu(false)}
            className="px-4 py-2 rounded-full inline-block"
          >
            About
          </a>
          <a
            href="#Projects"
            onClick={() => setMobileMenu(false)}
            className="px-4 py-2 rounded-full inline-block"
          >
            Projects
          </a>
          <a
            href="#Testimonial"
            onClick={() => setMobileMenu(false)}
            className="px-4 py-2 rounded-full inline-block"
          >
            Testimonial
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
