import React, { useState, useEffect } from "react";
import { header } from "../data";
import { menuItemsData } from "./menuItemsData";
import MenuItems from "./MenuItems";
import MobileNav from "./MobileNav";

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
      } fixed max-w-[1440px] left-0 right-0 mx-auto flex justify-between items-center px-[20px] lg:px-[80px] z-30 transition-all duration-300`}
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
      {/* for small screens */}
      <MobileNav />
    </header>
  );
};

export default Header;
