"use client";

import Image from "next/image";
import { navItems } from "@/lib/constants";
import { useState } from "react";

type MenuItem = {
  name: string;
  href?: string;
  subitems?: MenuItem[];
};

function SubMenu({ item, level = 0 }: { item: MenuItem; level?: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <a
        href={item.href}
        className="block text-md font-bold text-muted-foreground hover:text-foreground transition-colors duration-200 px-2 py-1"
      >
        {item.name}
      </a>

      {item.subitems && isOpen && (
        <ul
          className={`absolute bg-white text-white w-[150px]  shadow-md border-b border-border/50
            ${level === 0 ? "top-full left-0" : "top-0 left-full"} 
          `}
        >
          {item.subitems.map((subItem, subIndex) => (
            <li key={subIndex}>
              <SubMenu item={subItem} level={level + 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="px-4 sm:px-6 lg:px-20">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Image src="/logo.png" alt="logo" width={200} height={80} />
          </div>

          <div className="hidden md:flex items-center space-x-4 relative">
            {navItems.map((item, index) => (
              <SubMenu item={item} key={index} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
