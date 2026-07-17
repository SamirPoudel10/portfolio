import React from "react";
import { Link } from "@tanstack/react-router";
import { 
  FaGithub, 
  FaLinkedin, 
  FaInstagram, 
  FaYoutube, 
  FaXTwitter, 
  FaGlobe 
} from "react-icons/fa6";
import type { IconType } from "react-icons";

// Data configuration
const footerLinks = [
  {
    title: "Navigation",
    links: [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/project", label: "Projects" },
      { to: "/blog", label: "Blogs" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

const platformIcons: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  youtube: FaYoutube,
  twitter: FaXTwitter,
  x: FaXTwitter,
};

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1126px] px-6 py-10 md:py-16">
        {/* Top Section */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-6">
          
          {/* Brand Column */}
          <div className="flex flex-col items-start gap-3 max-w-xs">
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                JD
              </div>
              <span className="font-sans text-[17px] font-bold tracking-tight text-primary">
                Your Name
              </span>
            </Link>
            <p className="m-0 mt-2 text-[14px] leading-relaxed text-foreground opacity-80">
              Building digital experiences with passion, curiosity, and modern technology.
            </p>
          </div>

          {/* Links & Socials Grid */}
          <div className="flex gap-16 sm:gap-24">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h3 className="m-0 text-[14px] font-bold uppercase tracking-wider text-foreground">
                  {group.title}
                </h3>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[14px] font-medium text-foreground no-underline transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-0 border-t border-border" />

        {/* Bottom Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 text-[13px] text-foreground opacity-70">
            &copy; {currentYear} Your Name. All rights reserved.
          </p>
          
          {/* Social Icons (Row) */}
          <div className="flex gap-4">
             {[
               { icon: FaGithub, href: "#" },
               { icon: FaLinkedin, href: "#" },
               { icon: FaXTwitter, href: "#" }
             ].map((social, i) => {
               const Icon = social.icon;
               return (
                 <a key={i} href={social.href} className="text-foreground/70 hover:text-primary transition-colors">
                   <Icon size={18} />
                 </a>
               )
             })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;