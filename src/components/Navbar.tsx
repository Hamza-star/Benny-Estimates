"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Info,
  Wrench,
  Layers,
  Building2,
  FileText,
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Construct Estimates Logo"
            width={180}
            height={50}
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="flex gap-6 font-sans">
            {/* About Us */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-gray-700 hover:text-[#0163BE]">
                About Us
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="grid gap-3 w-56">
                  <li>
                    <Link
                      href="/about/company"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Company Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/team"
                      className="flex items-center gap-2 text-gray-700 hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Our Team
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-gray-700 ">
                Our Projects
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="grid gap-3 w-56">
                  <li>
                    <Link
                      href="/about/company"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Company Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/team"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Our Team
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Our Services */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-gray-700 hover:text-[#0163BE]">
                Our Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="grid gap-3 w-56">
                  <li>
                    <Link
                      href="/services/estimation"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Estimation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/consulting"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Consulting
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/design"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Design
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-gray-700 hover:text-[#0163BE]">
                Our Team
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="grid gap-3 w-56">
                  <li>
                    <Link
                      href="/about/company"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Company Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/team"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Our Team
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Contact Us (static) */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/contact"
                  className="text-gray-700 font-medium hover:text-[#0163BE]"
                >
                  Contact Us
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA Button (Desktop only) */}
        <motion.div whileHover={{ x: 5 }} className="hidden md:block">
          <Button className="bg-[#0163BE] hover:bg-[#014f94] rounded-4xl text-white flex items-center font-semibold">
            Affordable Estimate (30% off)
            <ArrowRight size={18} />
          </Button>
        </motion.div>

        {/* Hamburger Menu (Mobile) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="text-black focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown with ShadCN NavigationMenu */}
      {mobileMenuOpen && (
        <NavigationMenu className="md:hidden">
          <NavigationMenuList className="flex flex-col gap-2 p-4">
            {/* About Us */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-black hover:text-[#0163BE]">
                About Us
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="flex flex-col gap-2">
                  <li>
                    <Link
                      href="/about/company"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Company Overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/team"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Info
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Our Team
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Our Services */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-black hover:text-[#0163BE]">
                Our Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-4 bg-white shadow-md rounded-lg">
                <ul className="flex flex-col gap-2">
                  <li>
                    <Link
                      href="/services/estimation"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Estimation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/consulting"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Consulting
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/design"
                      className="flex items-center gap-2 text-black hover:text-[#0163BE]"
                    >
                      <Wrench
                        size={18}
                        className="p-1 bg-gray-200 rounded-full text-black"
                      />{" "}
                      Design
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Contact Us */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/contact"
                  className="text-black hover:text-[#0163BE]"
                >
                  Contact Us
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Mobile CTA Button */}
            <motion.div whileHover={{ x: 5 }}>
              <Button className="bg-[#0163BE] hover:bg-[#014f94] text-white flex items-center gap-2 font-normal w-full mt-2">
                Get Estimate with our best price
                <ArrowRight size={18} />
              </Button>
            </motion.div>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </header>
  );
}
