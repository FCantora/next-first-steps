import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import React from "react";
import { ActiveLink } from "../active-link/ActiveLink";

const NavItems = [
  { path: "/about", text: "About" },
  { path: "/pricing", text: "Pricing" },
  { path: "/contact", text: "Contact" },
];

export const Navbar = () => {
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 py-2 px-4 m-2 rounded justify-between">
      <Link className="mr-2 flex items-center gap-2" href="/">
        <HomeIcon />
        <p>Home</p>
      </Link>
      <div className="flex gap-4">
        {NavItems.map((item) => (
          <ActiveLink key={item.path} {...item} />
        ))}
      </div>
    </nav>
  );
};
