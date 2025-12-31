import { Link } from "react-router-dom";
import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";

import CloseButton from "./CloseButton";
import Logo from "../logo/Logo";

import img1 from "../../images/sidebar/1.webp";
import img2 from "../../images/sidebar/2.webp";
import img3 from "../../images/sidebar/3.webp";
import img4 from "../../images/sidebar/4.webp";
import img5 from "../../images/sidebar/5.webp";
import img6 from "../../images/sidebar/6.webp";

function Sidebar({ isSidebarOpen, handleToggleSidebar }) {
  return (
    <aside
      className={`fixed bottom-0 left-0 top-0 z-50 flex w-3/4 flex-col gap-12 overflow-y-scroll bg-white px-9 py-7 shadow-2xl transition-all duration-300 ${
        isSidebarOpen ? "translate-x-[0%]" : "translate-x-[-100%]"
      }`}
    >
      <header>
        <Logo size="w-20" type="black" />
        <CloseButton onClick={handleToggleSidebar} />
      </header>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">About Us</h2>
        <p className="font-medium text-gray-400">
          Find out who we are and what makes us unique. We are a
          community-driven gym committed to providing personalized fitness
          experiences for all levels of fitness enthusiasts in a welcoming and
          supportive environment.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Gallery</h2>
        <div className="grid grid-cols-3 gap-2.5 3xl:gap-4">
          <img
            src={img1}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
          <img
            src={img2}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
          <img
            src={img3}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
          <img
            src={img4}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
          <img
            src={img5}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
          <img
            src={img6}
            alt=""
            className="h-full w-full cursor-pointer rounded-lg"
          />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Contact Info</h2>
        <div className="flex flex-col items-start gap-2">
          <Link
            to="/"
            className="focus flex items-center gap-2 font-medium text-gray-400 transition-colors duration-300 hover:text-[#f2b022]"
          >
            <FaLocationDot className="text-[#f2b022]" />
            Koramangala, Maruthinagar, Bengaluru
          </Link>
          <Link
            to="tel:+91 98440 55525"
            className="focus flex items-center gap-2 font-medium text-gray-400 transition-colors duration-300 hover:text-[#f2b022]"
          >
            <FaPhone className="text-[#f2b022]" /> +91 98440 55525

          </Link>
          <Link
            to="jaguarfitness2@gmail.com"
            className="focus flex items-center gap-2 font-medium text-gray-400 transition-colors duration-300 hover:text-[#f2b022]"
          >
            <FaEnvelope className="text-[#f2b022]" /> jaguarfitness2@gmail.com
          </Link>
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Follow Us</h2>
        <div className="flex gap-3">
          <Link className="rounded-full gradient-gold-bg p-3 text-white">
            <FaFacebookF className="h-auto w-6" />
          </Link>
          <Link className="rounded-full gradient-gold-bgp-3 text-white">
            <FaXTwitter className="h-auto w-6" />
          </Link>
          <Link className="rounded-full gradient-gold-bg p-3 text-white">
            <FaInstagram className="h-auto w-6" />
          </Link>
        </div>
      </section>
    </aside>
  );
}

export default Sidebar;
