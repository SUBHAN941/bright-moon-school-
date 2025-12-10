import React, { useRef, useState } from "react";
import {
  X,
  ZoomIn,
  Camera,
  Images,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  Sparkles,
  Play,
  Heart,
  Share2,
  Download,
  Maximize2,
} from "lucide-react";
import { useInView, motion, AnimatePresence } from "framer-motion";

function Gallery() {
  const galleryRef = useRef(null);
  const galleryInView = useInView(galleryRef, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const filters = [
    { id: "all", label: "All Photos", icon: <Grid3X3 size={16} /> },
    { id: "campus", label: "Campus", icon: <Camera size={16} /> },
    { id: "events", label: "Events", icon: <Sparkles size={16} /> },
    { id: "activities", label: "Activities", icon: <Play size={16} /> },
  ];

  const images = [
    {
      src: "/school.jpg",
      label: "School Building",
      desc: "Our modern campus with state-of-the-art facilities",
      category: "campus",
      featured: true,
    },
    {
      src: "/assembly.jpg",
      label: "Morning Assembly",
      desc: "Daily gathering fostering unity and discipline",
      category: "events",
      featured: false,
    },
    {
      src: "/resultday.jpg",
      label: "Result Day",
      desc: "Celebrating academic achievements and excellence",
      category: "events",
      featured: true,
    },
    {
      src: "/classroom.jpg",
      label: "Smart Classroom",
      desc: "Interactive learning with modern technology",
      category: "campus",
      featured: false,
    },
    {
      src: "/library.jpg",
      label: "Library",
      desc: "A treasure trove of knowledge and wisdom",
      category: "campus",
      featured: false,
    },
    {
      src: "/sports.jpg",
      label: "Sports Day",
      desc: "Promoting physical fitness and team spirit",
      category: "activities",
      featured: true,
    },
    {
      src: "/science-lab.jpg",
      label: "Science Lab",
      desc: "Hands-on experiments and discoveries",
      category: "campus",
      featured: false,
    },
    {
      src: "/annual-function.jpg",
      label: "Annual Function",
      desc: "Showcasing talent and creativity",
      category: "events",
      featured: false,
    },
  ];

  const filteredImages =
    activeFilter === "all"
      ? images
      : images.filter((img) => img.category === activeFilter);

  const openImage = (img, index) => {
    setSelectedImage(img);
    setSelectedIndex(index);
  };

  const navigateImage = (direction) => {
    const newIndex =
      direction === "next"
        ? (selectedIndex + 1) % filteredImages.length
        : (selectedIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  // Generate placeholder for missing images
  const getPlaceholder = (label, color = "#f97316") => {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:${encodeURIComponent(
      color
    )};stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23fbbf24;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23grad)' width='600' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='28' font-family='Arial' font-weight='bold' text-anchor='middle' dy='.3em' fill='white'%3E📷 ${encodeURIComponent(
      label
    )}%3C/text%3E%3C/svg%3E`;
  };

  return (
    <>
      <section
        id="gallery"
        ref={galleryRef}
        className="py-20 bg-gradient-to-br from-slate-100 via-white to-orange-50/30 relative overflow-hidden"
      >
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-3xl -top-48 -left-48" />
          <div className="absolute w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-3xl top-1/2 -right-48" />
          <div className="absolute w-[300px] h-[300px] bg-blue-200/15 rounded-full blur-3xl bottom-0 left-1/3" />

          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.1) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <motion.div
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          animate={galleryInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-200/60 text-orange-600 rounded-full font-semibold text-sm shadow-sm mb-4">
              <Images className="w-4 h-4" />
              Photo Gallery
            </span>

            <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
              Glimpses of{" "}
              <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                School Life
              </span>
            </h2>

            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-12 h-1 bg-slate-300 rounded-full" />
              <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              <div className="w-12 h-1 bg-slate-300 rounded-full" />
            </div>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our vibrant campus, memorable events, and the everyday
              moments that make our school special
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-200"
                    : "bg-white/80 text-slate-600 border border-slate-200 hover:border-orange-200 hover:bg-orange-50"
                }`}
              >
                {filter.icon}
                {filter.label}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, i) => (
                <motion.div
                  key={img.label}
                  layout
                  variants={itemVariants}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -8 }}
                  onClick={() => openImage(img, i)}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-500 ${
                    img.featured ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  {/* Image Container */}
                  <div className="relative h-72 sm:h-80 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = getPlaceholder(img.label);
                      }}
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                    {/* Featured Badge */}
                    {img.featured && (
                      <div className="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5">
                        <Sparkles size={12} />
                        Featured
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-semibold rounded-full capitalize shadow-sm">
                      {img.category}
                    </div>

                    {/* Zoom Icon */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/95 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-xl">
                      <ZoomIn className="text-orange-500" size={28} />
                    </div>

                    {/* Bottom Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-white font-bold text-xl mb-1">
                        {img.label}
                      </h3>
                      <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                        {img.desc}
                      </p>
                    </div>

                    {/* Hover Border Effect */}
                    <div className="absolute inset-0 border-4 border-transparent group-hover:border-orange-500/50 rounded-2xl transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* View More Button */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-700 border-2 border-slate-200 rounded-xl font-bold hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 transition-all duration-300 shadow-sm hover:shadow-md">
              <Images className="w-5 h-5" />
              View All Photos
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Stats Banner */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { value: "500+", label: "Photos", icon: <Camera size={20} /> },
              { value: "50+", label: "Events", icon: <Sparkles size={20} /> },
              { value: "30+", label: "Years", icon: <Heart size={20} /> },
              { value: "1000+", label: "Memories", icon: <Images size={20} /> },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/60 text-center hover:shadow-lg hover:border-orange-200 transition-all duration-300 group"
              >
                <div className="inline-flex p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl text-orange-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <p className="text-2xl font-black text-slate-800">{stat.value}</p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 group z-10"
            >
              <X
                className="text-white group-hover:rotate-90 transition-transform duration-300"
                size={24}
              />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("prev");
              }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 group z-10"
            >
              <ChevronLeft
                className="text-white group-hover:-translate-x-1 transition-transform"
                size={28}
              />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("next");
              }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 group z-10"
            >
              <ChevronRight
                className="text-white group-hover:translate-x-1 transition-transform"
                size={28}
              />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-800">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.label}
                  className="w-full h-auto max-h-[70vh] object-contain"
                  onError={(e) => {
                    e.target.src = getPlaceholder(selectedImage.label);
                  }}
                />

                {/* Image Counter */}
                <div className="absolute top-4 left-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                  {selectedIndex + 1} / {filteredImages.length}
                </div>
              </div>

              {/* Image Info */}
              <div className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-white text-2xl font-bold mb-1">
                      {selectedImage.label}
                    </h3>
                    <p className="text-slate-400">{selectedImage.desc}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all duration-300 hover:scale-110">
                      <Heart size={20} />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all duration-300 hover:scale-110">
                      <Share2 size={20} />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all duration-300 hover:scale-110">
                      <Download size={20} />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all duration-300 hover:scale-110">
                      <Maximize2 size={20} />
                    </button>
                  </div>
                </div>

                {/* Category Tag */}
                <div className="mt-4 flex items-center gap-2">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold rounded-full capitalize">
                    {selectedImage.category}
                  </span>
                  {selectedImage.featured && (
                    <span className="px-3 py-1.5 bg-white/20 text-white text-xs font-bold rounded-full flex items-center gap-1">
                      <Sparkles size={12} />
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Navigation */}
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {filteredImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation();
                      openImage(img, i);
                    }}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedIndex === i
                        ? "border-orange-500 scale-110"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = getPlaceholder(img.label);
                      }}
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Keyboard Navigation Hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 text-white/50 text-sm">
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded">←</kbd>
                <kbd className="px-2 py-1 bg-white/10 rounded">→</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white/10 rounded">ESC</kbd>
                Close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Scrollbar Hide */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}

export default Gallery;