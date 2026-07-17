import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CgGitFork, CgFileDocument } from "react-icons/cg";
import { ImBlog } from "react-icons/im";
import {
  AiFillStar,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
  AiOutlineMail, // Added Contact icon
} from "react-icons/ai";

const navLinks = [
  { to: "/", label: "Home", icon: AiOutlineHome },
  { to: "/about", label: "About", icon: AiOutlineUser },
  { to: "/project", label: "Projects", icon: AiOutlineFundProjectionScreen },
  { to: "/blog", label: "Blogs", icon: ImBlog },
  { to: "/contact", label: "Contact", icon: AiOutlineMail }, // Added Contact link
];

function NavBar() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scrollHandler = () => setScrolled(window.scrollY >= 20);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background/95 shadow-md backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center">
          <img src="akp-logo.svg" alt="brand" className="h-10 w-auto" />
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-controls="responsive-nav"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="flex flex-col gap-1.5 md:hidden text-foreground"
        >
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
        </button>

        {/* Links */}
        <div
          id="responsive-nav"
          className={`${
            expanded ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col gap-1 bg-background px-4 pb-4 shadow-md md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setExpanded(false)}
              className="flex items-center gap-1.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary md:py-0"
            >
              <Icon className="mb-0.5" /> {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;