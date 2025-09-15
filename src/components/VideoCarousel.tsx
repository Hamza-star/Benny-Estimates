// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ArrowLeft, ArrowRight, X, Play } from "lucide-react";

// const videos = [
//   {
//     id: 1,
//     videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
//     thumbnail: "/thumb1.png",
//     name: "@John",
//     avatar: "/avatar.png",
//   },
//   {
//     id: 2,
//     videoUrl: "https://www.w3schools.com/html/movie.mp4",
//     thumbnail: "/thumb2.png",
//     name: "@Jane Smith",
//     avatar: "/avatar.png",
//   },
//   {
//     id: 3,
//     videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
//     thumbnail: "/thumb3.png",
//     name: "@Michael Lee",
//     avatar: "/avatar.png",
//   },
//   {
//     id: 4,
//     videoUrl: "https://www.w3schools.com/html/movie.mp4",
//     thumbnail: "/thumb4.png",
//     name: "@Emily Clark",
//     avatar: "/avatar.png",
//   },
//   {
//     id: 5,
//     videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
//     thumbnail: "/thumb5.png",
//     name: "@David Brown",
//     avatar: "/avatar.png",
//   },
//   {
//     id: 6,
//     videoUrl: "https://www.w3schools.com/html/movie.mp4",
//     thumbnail: "/thumb1.png",
//     name: "@Wilson",
//     avatar: "/avatar.png",
//   },
// ];

// export default function VideoCarousel() {
//   const [startIndex, setStartIndex] = useState(0);
//   const [activeVideo, setActiveVideo] = useState<number | null>(null);

//   const visibleCards = Array.from({ length: 5 }).map(
//     (_, i) => videos[(startIndex + i) % videos.length]
//   );

//   const prev = () =>
//     setStartIndex((prev) => (prev - 1 + videos.length) % videos.length);
//   const next = () => setStartIndex((prev) => (prev + 1) % videos.length);

//   return (
//     <section className="relative w-full py-44 bg-[#F8FAFC] overflow-hidden">
//       {/* Arrows */}
//       <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10">
//         <button
//           className="bg-[#0163BE] p-3 rounded-full flex items-center justify-center"
//           onClick={prev}
//         >
//           <ArrowLeft size={20} className="text-white" />
//         </button>
//       </div>
//       <div className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10">
//         <button
//           className="bg-[#0163BE] p-3 rounded-full flex items-center justify-center"
//           onClick={next}
//         >
//           <ArrowRight size={20} className="text-white" />
//         </button>
//       </div>

//       {/* Cards */}
//       <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-4 relative">
//         {visibleCards.map((video, idx) => {
//           const isCenter = idx === 2;
//           const rotate = isCenter ? 0 : idx < 2 ? -5 : 5;

//           const width = isCenter
//             ? "w-72 md:w-140 lg:w-110"
//             : "w-36 md:w-140 lg:w-110";

//           return (
//             <motion.div
//               key={video.id}
//               className={`relative ${width} bg-blue-500 rounded-xl shadow-md flex-shrink-0 cursor-pointer`}
//               style={{ rotate }}
//             >
//               {/* Avatar + name top-left */}
//               <div className="absolute -top-6 left-4 flex items-center gap-2 z-10">
//                 <img
//                   src={video.avatar}
//                   alt={video.name}
//                   className="w-10 h-10 rounded-full border-2 border-white"
//                 />
//                 <span className="font-bold text-sm font-sans">
//                   {video.name}
//                 </span>
//               </div>

//               {/* Image */}
//               <div className="mt-6 rounded-xl overflow-hidden relative">
//                 <img
//                   src={video.thumbnail}
//                   alt={video.name}
//                   className="w-full h-40 md:h-48 object-cover rounded-t-xl"
//                 />
//                 {/* Play button + title */}
//                 <div className="absolute bottom-2 left-2 flex items-center gap-2">
//                   <motion.button
//                     className="bg-[#0163BE] p-2 rounded-full flex items-center justify-center"
//                     animate={{ opacity: [0.7, 1, 0.7] }}
//                     transition={{ repeat: Infinity, duration: 1.5 }}
//                     onClick={() => setActiveVideo(video.id)}
//                   >
//                     <Play size={18} className="text-white" />
//                   </motion.button>
//                   <span className="text-white font-bold text-sm">
//                     WATCH THE REVIEW
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Lightbox / Video Modal */}
//       <AnimatePresence>
//         {activeVideo && (
//           <motion.div
//             className="fixed inset-0 flex justify-center items-center z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             {/* Background fade (opacity only, keep page visible) */}
//             <motion.div
//               className="absolute inset-0 bg-opacity-30"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//             />

//             {/* Video modal */}
//             <motion.div
//               className="relative w-full max-w-4xl p-4 z-20"
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//             >
//               {/* Close button */}
//               <button
//                 className="absolute top-4 right-4 text-gray-800 z-50"
//                 onClick={() => setActiveVideo(null)}
//               >
//                 <X size={28} />
//               </button>

//               {/* Top avatar + name */}
//               <div className="flex items-center gap-4 mb-4">
//                 <img
//                   src={videos.find((v) => v.id === activeVideo)?.avatar}
//                   alt="avatar"
//                   className="w-12 h-12 rounded-full border-2 border-gray-200"
//                 />
//                 <span className="text-gray-800 font-bold text-lg">
//                   {videos.find((v) => v.id === activeVideo)?.name}
//                 </span>
//               </div>

//               {/* Video */}
//               <video
//                 src={videos.find((v) => v.id === activeVideo)?.videoUrl}
//                 controls
//                 autoPlay
//                 className="w-full rounded-lg shadow-lg"
//               />
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Play } from "lucide-react";

const videos = [
  {
    id: 1,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "/thumb1.png",
    name: "@John",
    avatar: "/avatar.png",
  },
  {
    id: 2,
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "/thumb2.png",
    name: "@Jane Smith",
    avatar: "/avatar.png",
  },
  {
    id: 3,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "/thumb3.png",
    name: "@Michael Lee",
    avatar: "/avatar.png",
  },
  {
    id: 4,
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "/thumb5.png",
    name: "@Emily Clark",
    avatar: "/avatar.png",
  },
  {
    id: 5,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "/thumb4.png",
    name: "@David Brown",
    avatar: "/avatar.png",
  },
  {
    id: 6,
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "/thumb1.png",
    name: "@Wilson",
    avatar: "/avatar.png",
  },
];

export default function VideoCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const visibleCards = Array.from({ length: 5 }).map(
    (_, i) => videos[(startIndex + i) % videos.length]
  );

  const prev = () =>
    setStartIndex((prev) => (prev - 1 + videos.length) % videos.length);
  const next = () => setStartIndex((prev) => (prev + 1) % videos.length);

  return (
    <section className="relative w-full py-36 overflow-hidden">
      {/* Arrows */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10">
        <button
          className="bg-[#0163BE] p-3 rounded-full flex items-center justify-center"
          onClick={prev}
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
      </div>
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10">
        <button
          className="bg-[#0163BE] p-3 rounded-full flex items-center justify-center"
          onClick={next}
        >
          <ArrowRight size={20} className="text-white" />
        </button>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-4 relative">
        {visibleCards.map((video, idx) => {
          const isCenter = idx === 2;
          const rotate = isCenter ? 0 : idx < 2 ? -5 : 5;

          const width = isCenter
            ? "w-72 md:w-140 lg:w-110"
            : "w-36 md:w-140 lg:w-110";

          return (
            <motion.div
              key={video.id}
              className={`relative ${width} bg-white rounded-xl shadow-md flex-shrink-0 cursor-pointer`}
              style={{ rotate }}
              onClick={() => setActiveVideo(video.id)}
            >
              {/* Avatar + name top-left */}
              <div className="absolute -top-6 left-4 flex items-center gap-2 z-10">
                <img
                  src={video.avatar}
                  alt={video.name}
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <span className="font-bold text-sm font-sans">
                  {video.name}
                </span>
              </div>

              {/* Card content */}
              <div className="relative flex flex-col items-center justify-center h-80  rounded-xl overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.name}
                  className="h-68  w-92 object-cover rounded-xl"
                />

                {/* Play button + title */}
                <div className="absolute mr-44 bottom-8 flex items-center gap-2">
                  <motion.button
                    className="bg-white p-2 rounded-full flex items-center justify-center"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Play size={18} className="text-[#0163BE]" />
                  </motion.button>
                  <span className="text-white font-bold text-sm">
                    WATCH THE REVIEW
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox / Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Background blur only, not black */}
            <motion.div
              className="absolute inset-0 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Video modal */}
            <motion.div
              className="relative w-full max-w-4xl p-4 z-20"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              {/* Close button */}
              <button
                className="absolute top-4 right-4 text-gray-800 z-50"
                onClick={() => setActiveVideo(null)}
              >
                <X size={28} />
              </button>

              {/* Top avatar + name */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={videos.find((v) => v.id === activeVideo)?.avatar}
                  alt="avatar"
                  className="w-12 h-12 rounded-full border-2 border-gray-200"
                />
                <span className="text-gray-800 font-bold text-lg">
                  {videos.find((v) => v.id === activeVideo)?.name}
                </span>
              </div>

              {/* Video */}
              <video
                src={videos.find((v) => v.id === activeVideo)?.videoUrl}
                controls
                autoPlay
                className="w-full rounded-lg shadow-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
