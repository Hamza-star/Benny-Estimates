import {
  Facebook,
  FacebookIcon,
  Linkedin,
  LinkedinIcon,
  Phone,
} from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className=" text-gray-700 py-12 relative">
      {/* Content with background image */}
      <div className="relative w-full flex flex-col items-center">
        {/* Background Image */}
        <div className="absolute inset-0 top-0  w-full overflow-hidden pointer-events-none">
          <Image
            src="/footer.png" // your transparent footer image
            alt="Footer Background"
            layout="fill"
            objectFit="contain"
            objectPosition="top center"
            className="opacity-60 h-[500px]"
          />
        </div>

        <div className="container mx-auto px-4 flex flex-col items-center relative z-10">
          {/* Company Logo */}
          <div className="mb-6">
            <Image
              src="/logo.png"
              alt="Construct Estimates Logo"
              width={220}
              height={100}
              className="object-contain"
            />
          </div>

          {/* Tagline */}
          <p className="text-center text-sms text-gray-600 mb-6 mt-2 max-w-2xl">
            Essential for precise budgeting and efficient resource allocation in
            construction projects.
          </p>

          {/* Navigation Links */}
          <div className="flex flex-row space-x-6 mb-8 text-gray-600">
            <a href="#" className="text-sm underline transition-colors">
              Home
            </a>
            <a href="#" className="text-sm underline transition-colors">
              About Us
            </a>
            <a href="#" className="text-sm underline transition-colors">
              Blog
            </a>
            <a href="#" className="text-sm underline transition-colors">
              Privacy Policy
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex flex-row space-x-2 mb-6">
            <div className=" p-2 rounded-full text-white">
              <Image
                src="/fb.png"
                alt="US Flag"
                width={32}
                height={16}
                className="object-contain"
              />
            </div>
            <div className=" p-2 rounded-full text-white">
              <Image
                src="/linkedin.png"
                alt="US Flag"
                width={32}
                height={16}
                className="object-contain"
              />
            </div>
          </div>

          {/* Addresses */}
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8 mb-6">
            <div className="flex items-center space-x-2">
              <Image
                src="/usa.png"
                alt="US Flag"
                width={20}
                height={16}
                className="object-contain"
              />
              <span className="text-sm">
                2000 Taylor St, Houston, TX 77007, United States
              </span>
            </div>
            <span className="text-gray-400">|</span>
            <div className="flex items-center space-x-2">
              <Image
                src="/uk.png"
                alt="UK Flag"
                width={20}
                height={16}
                className="object-contain"
              />
              <span className="text-sm">
                118 Royal Terrace, Craigieburn VIC 3064
              </span>
            </div>
            <span className="text-gray-400">|</span>
            <div className="flex items-center space-x-2">
              <Image
                src="/ca.png"
                alt="Canada Flag"
                width={20}
                height={16}
                className="object-contain"
              />
              <span className="text-sm">
                2 Simcoe St S #300, Oshawa, ON L1H 8C1, Canada
              </span>
            </div>
          </div>

          {/* Phone Numbers */}
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-2 md:space-y-0 md:space-x-10 mb-6">
            <div className="flex items-center space-x-2">
              <Phone size={18} className="text-[#0163BE]" />
              <span className="text-sm">(346) 660-2440</span>
            </div>
            <span className="text-gray-400">|</span>
            <div className="flex items-center space-x-2">
              <Phone size={18} className="text-[#0163BE]" />
              <span className="text-sm">0455 843 274</span>
            </div>
            <span className="text-gray-400">|</span>
            <div className="flex items-center space-x-2">
              <Phone size={18} className="text-[#0163BE]" />
              <span className="text-sm">(365) 607-7238</span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider and Copyright outside the background image */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="w-full border-t border-gray-300 mb-6"></div>
        <p className="text-gray-500 text-sm text-center">
          Copyright 2023. All rights reserved - Construct Estimates
        </p>
      </div>
    </footer>
  );
};

export default Footer;
