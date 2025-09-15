"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "/building-left.png",
  "/building-right.png",
  "/I3.png",
  "/I4.png",
  "/I6.png",
  "/I7.png",
];

export const InfiniteImageCarousel = () => {
  return (
    <div className="overflow-hidden relative w-full py-8 bg-gray-50">
      <motion.div
        className="flex gap-6"
        animate={{
          x: ["0%", "-50%"], // seamless loop
          transition: {
            x: {
              repeat: Infinity,
              repeatType: "loop" as const,
              duration: 5, // faster speed (was 20)
              ease: "linear",
            },
          },
        }}
      >
        {[...images, ...images].map((src, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-[24%]" // 4 images per screen width
          >
            <Image
              src={src}
              alt={`carousel-${idx}`}
              width={300}
              height={300} // increased height
              className="rounded-md object-cover w-full h-11/12" // h-72 = ~288px
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
