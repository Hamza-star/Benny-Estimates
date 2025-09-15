"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hammer,
  Zap,
  Paintbrush,
  BrickWall,
  Wrench,
  Cog,
  DoorClosed,
  Layers,
  Droplet,
  Ruler,
} from "lucide-react";

const services = [
  {
    icon: <Hammer className="w-6 h-6" />,
    title: "Concrete Estimating",
    description:
      "Our concrete estimating services are designed to support contractors in accurately estimating the costs and quantities related to concrete construction. Our expert team provides thorough and reliable takeoffs and estimates, whether it’s foundations, slabs, driveways, or parking lots. With the highest bid-winning ratio and utilizing advanced software such as Bluebeam, Planswift, and Accubid, we ensure high accuracy in our estimates. By partnering with us, you can enhance your chances of securing projects and optimizing your construction budget.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Electric Estimating",
    description:
      "We deliver precise electrical estimates covering wiring, panels, lighting, and electrical systems with advanced software tools.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Paintbrush className="w-6 h-6" />,
    title: "Interior & Exterior Finishes",
    description:
      "From painting to flooring, our estimates ensure accurate costs for interior and exterior finishing works.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <BrickWall className="w-6 h-6" />,
    title: "Masonry Estimating",
    description:
      "We provide detailed masonry cost estimates for brickwork, stone, and block construction.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "MEP Estimating",
    description:
      "Mechanical, Electrical, and Plumbing estimates with precise breakdowns for complex projects.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Cog className="w-6 h-6" />,
    title: "Metal Estimating",
    description:
      "Accurate metal takeoffs for steel structures, fabrications, and installations.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <DoorClosed className="w-6 h-6" />,
    title: "Openings Estimating",
    description:
      "Estimates for doors, windows, and frames to ensure accurate budgeting for openings.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Sitework Estimating",
    description:
      "Site preparation, grading, excavation, and utilities cost estimates for accurate budgeting.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Droplet className="w-6 h-6" />,
    title: "Thermal/Moisture Protection",
    description:
      "We estimate waterproofing, insulation, and protective systems with precise material calculations.",
    image: "/Concrete-Estimation.jpg",
  },
  {
    icon: <Ruler className="w-6 h-6" />,
    title: "Lumber Takeoff",
    description:
      "Detailed lumber takeoffs to ensure correct material quantities and costs for wood structures.",
    image: "/Concrete-Estimation.jpg",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24 font-serif">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold">
          Construction TakeOff <span className="text-[#0163BE]">Services</span>
        </h2>
        <p className="text-gray-500 mt-2 font-sans">
          We specialize in providing construction takeoff services that support
          contractors in accurately estimating costs and quantities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side - Services List */}
        <div className="flex flex-col gap-4">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left font-semibold transition-all ${
                activeIndex === index
                  ? "bg-white shadow-md text-[#0163BE]"
                  : "text-gray-600 hover:text-[#0163BE] hover:bg-gray-50"
              }`}
            >
              <span
                className={`${
                  activeIndex === index ? "text-[#0163BE]" : "text-gray-400"
                }`}
              >
                {service.icon}
              </span>
              {service.title}
            </button>
          ))}
        </div>

        {/* Right Side - Active Content */}
        <div className="lg:col-span-2 bg-blue-50 rounded-xl p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-4">
                {services[activeIndex].title}
              </h3>
              <p className="text-gray-600 mb-6">
                {services[activeIndex].description}
              </p>
              <img
                src={services[activeIndex].image}
                alt={services[activeIndex].title}
                className="w-full h-92 object-cover rounded-lg shadow"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
