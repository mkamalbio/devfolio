"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import {
  SunIcon,
  MoonIcon,
  XMarkIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/blogs", label: "Blogs" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <nav className="fixed z-50 w-full backdrop-blur-sm bg-white/80 dark:bg-dark/80">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Desktop menu */}
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-primary text-xl font-bold">
            Devfolio&trade;
          </Link>
          {/* Desktop menus */}
          <div className="hidden items-center gap-8 md:flex">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-primary transition-colors ${isActive ? "text-primary font-bold" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={toggleTheme}
              className="hover:text-primary transition-colors"
            >
              {theme === "dark" ? (
                <SunIcon className="size-5" />
              ) : (
                <MoonIcon className="size-5" />
              )}
            </button>
          </div>
          <button
            onClick={toggleMobileMenu}
            className="rounded-lg p-2 hover:bg-gray-100 md:hidden dark:hover:bg-gray-700"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="size-6" />
            ) : (
              <Bars3Icon className="size-6" />
            )}
          </button>
        </div>
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="space-y-6 py-6">
              {menuItems.map((item) => (
                <Link
                  onClick={toggleMobileMenu}
                  href={item.href}
                  key={item.href}
                  className="hover:text-primary block transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={toggleTheme}
                className="hover:text-primary flex items-center gap-2 transition-colors"
              >
                {theme === "dark" ? (
                  <>
                    <SunIcon className="size-5" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <MoonIcon className="size-5" />
                    Dark Mode
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
