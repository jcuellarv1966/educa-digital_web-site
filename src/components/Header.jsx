import React, { useState, useEffect } from "react";
import { header } from "../data";
import { menuItemsData } from "./menuItemsData";
import MenuItems from "./MenuItems";
import MobileNav from "./MobileNav";
import { FaWhatsapp, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Header = () => {
  const [isActive, setIsActive] = useState(false);
  const depthLevel = 0;

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 0 ? setIsActive(true) : setIsActive(false);
    });
  });

  const { logo, btnLoginText, btnSignupText } = header;

  return (
    <header
      className={`${
        isActive ? "bg-neutral-500 py-[16px]" : "bg-transparent py-[20px]"
      } fixed max-w-[1440px] left-0 right-0 mx-auto flex justify-between items-center px-[20px] lg:px-[30px] z-30 transition-all duration-300`}
    >
      <a href="/">
        <img className="h-[30px]" src={logo} alt="" />
      </a>
      {/* for large screens */}
      <nav className="desktop-nav">
        <ul className="menus">
          {menuItemsData.map((menu, index) => {
            return (
              <MenuItems items={menu} key={index} depthLevel={depthLevel} />
            );
          })}
        </ul>
      </nav>
      <div className="hidden lg:flex space-x-4">
        <button className="btn btn-sm text-white hover:text-primary-200 transition">
          {btnLoginText}
        </button>
        <button className="btn btn-sm btn-primary">{btnSignupText}</button>
      </div>
      <li className="flex items-center">
        <a
          className={
            (isActive
              ? "lg:text-white lg:hover:text-green-400 text-white hover:text-green-400"
              : "text-white hover:text-green-600") +
            " px-2 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
          }
          href="https://www.whatsapp.com/"
          target={"_blank"}
          rel="noreferrer"
        >
          <FaWhatsapp />
        </a>
        <a
          className={
            (isActive
              ? "lg:text-white lg:hover:text-green-400 text-white hover:text-green-600"
              : "text-white hover:text-green-600") +
            " px-2 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
          }
          href="https://www.facebook.com/?locale=es_LA"
          target={"_blank"}
          rel="noreferrer"
        >
          <FaFacebook />
        </a>
        <a
          className={
            (isActive
              ? "lg:text-white lg:hover:text-green-600 text-white hover:text-green-600"
              : "text-white hover:text-green-600") +
            " px-2 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
          }
          href="https://www.instagram.com/educadigital1966/"
          target={"_blank"}
          rel="noreferrer"
        >
          <FaInstagram />
        </a>
        <a
          className={
            (isActive
              ? "lg:text-white lg:hover:text-green-600 text-white hover:text-green-600"
              : "text-white hover:text-green-600") +
            " px-2 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
          }
          href="https://x.com/educadigital66"
          target={"_blank"}
          rel="noreferrer"
        >
          <FaXTwitter />
        </a>
        <a
          className={
            (isActive
              ? "lg:text-white lg:hover:text-green-600 text-white hover:text-green-600"
              : "text-white hover:text-green-600") +
            " px-2 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
          }
          href="https://www.youtube.com/channel/UCyk9HpIcbQcQ9RcsF3Hwksw"
          target={"_blank"}
          rel="noreferrer"
        >
          <FaYoutube />
        </a>
      </li>
      {/* for small screens */}
      <MobileNav />
    </header>
  );
};

export default Header;
