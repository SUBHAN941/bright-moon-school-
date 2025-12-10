import React, { useRef, useState } from "react";
import {
  Trophy,
  Award,
  Star,
  Medal,
  Target,
  TrendingUp,
  Calendar,
  ChevronRight,
  Sparkles,
  Crown,
  GraduationCap,
  BookOpen,
  Users,
  Zap,
} from "lucide-react";
import { useInView, motion, AnimatePresence } from "framer-motion";

function Achievements() {
  const achievementsRef = useRef(null);
  const achievementsInView = useInView(achievementsRef, { once: true, margin: "-100px" });
  const [activeYear, setActiveYear] = useState("all");
  const [hoveredCard, setHoveredCard] = useState(null);

  const years = ["all", "2024", "2023", "2022", "2021"];

  const achievements = [
    {
      year: "2024",
      title: "Best Academic Performance",
      desc: "Recognized at district level for outstanding academic results and student development",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      iconBg: "bg-amber-500",
      icon: <Trophy size={24} />,
      stats: "Top 5%",
      category: "Academic",
      featured: true,
    },
    {
      year: "2024",
      title: "Sports Championship",
      desc: "Won inter-school cricket and football tournaments at regional level",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconBg: "bg-blue-500",
      icon: <Medal size={24} />,
      stats: "3 Trophies",
      category: "Sports",
      featured: false,
    },
    {
      year: "2023",
      title: "100% Pass Rate",
      desc: "All students successfully passed matriculation exams with flying colors",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      iconBg: "bg-emerald-500",
      icon: <GraduationCap size={24} />,
      stats: "100%",
      category: "Academic",
      featured: true,
    },
    {
      year: "2023",
      title: "Quran Competition",
      desc: "Our students secured top positions in regional Quran recitation competition",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      iconBg: "bg-purple-500",
      icon: <BookOpen size={24} />,
      stats: "1st Place",
      category: "Religious",
      featured: false,
    },
    {
      year: "2022",
      title: "Science Fair Winners",
      desc: "Multiple innovative projects won awards at inter-school science exhibition",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
      iconBg: "bg-rose-500",
      icon: <Zap size={24} />,
      stats: "5 Awards",
      category: "Science",
      featured: false,
    },
    {
      year: "2022",
      title: "Community Service Award",
      desc: "Recognized for outstanding contribution to local community welfare programs",
      color: "from-indigo-500 to-violet-500",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      iconBg: "bg-indigo-500",
      icon: <Users size={24} />,
      stats: "Excellence",
      category: "Service",
      featured: false,
    },
    {
      year: "2021",
      title: "Digital Learning Pioneer",
      desc: "Successfully implemented online learning during challenging times",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      iconBg: "bg-cyan-500",
      icon: <Target size={24} />,
      stats: "Innovation",
      category: "Technology",
      featured: false,
    },
    {
      year: "2021",
      title: "Best School Award",
      desc: "Awarded best school in the region for overall excellence and facilities",
      color: "from-yellow-500 to-amber-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      iconBg: "bg-yellow-500",
      icon: <Crown size={24} />,
      stats: "Regional",
      category: "Excellence",
      featured: true,
    },
  ];

  const filteredAchievements =
    activeYear === "all"
      ? achievements
      : achievements.filter((a) => a.year === activeYear);

  const stats = [
    { value: "50+", label: "Awards Won", icon: <Trophy size={22} /> },
    { value: "100%", label: "Pass Rate", icon: <TrendingUp size={22} /> },
    { value: "25+", label: "Competitions", icon: <Medal size={22} /> },
    { value: "10+", label: "Championships", icon: <Crown size={22} /> },
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="achievements"
      ref={achievementsRef}
      className="py-20 bg-gradient-to-br from-slate-100 via-white to-amber-50/30 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-amber-200/25 rounded-full blur-3xl -top-48 -right-48" />
        <div className="absolute w-[400px] h-[400px] bg-orange-200/20 rounded-full blur-3xl bottom-0 -left-48" />
        <div className="absolute w-[300px] h-[300px] bg-purple-200/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2" />

        {/* Floating Stars */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Star
              size={8 + Math.random() * 8}
              className="text-amber-400/40 fill-amber-400/40"
            />
          </motion.div>
        ))}

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.08) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={achievementsInView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-amber-200/60 text-amber-600 rounded-full font-semibold text-sm shadow-sm mb-4">
            <Trophy className="w-4 h-4" />
            Our Achievements
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
            Celebrating{" "}
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
            <div className="w-20 h-1.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Proud moments that showcase our unwavering commitment to academic
            excellence and holistic development
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/60 text-center shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300 group"
            >
              <div className="inline-flex p-2.5 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl text-amber-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <p className="text-3xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Year Filter Tabs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeYear === year
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-200"
                  : "bg-white/80 text-slate-600 border border-slate-200 hover:border-amber-200 hover:bg-amber-50"
              }`}
            >
              {year === "all" ? (
                <>
                  <Sparkles size={16} />
                  All Years
                </>
              ) : (
                <>
                  <Calendar size={16} />
                  {year}
                </>
              )}
            </button>
          ))}
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          <AnimatePresence mode="popLayout">
            {filteredAchievements.map((achievement, i) => (
              <motion.div
                key={achievement.title}
                layout
                variants={itemVariants}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative ${achievement.bgColor} backdrop-blur-sm rounded-2xl p-6 border ${achievement.borderColor} hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer`}
              >
                {/* Hover Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Featured Badge */}
                {achievement.featured && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-md flex items-center gap-1">
                    <Crown size={10} />
                    Featured
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Year Badge */}
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${achievement.color} rounded-xl text-white font-bold text-lg mb-4 shadow-lg group-hover:scale-105 group-hover:rotate-2 transition-all duration-300`}
                  >
                    <Calendar size={16} />
                    {achievement.year}
                  </div>

                  {/* Icon */}
                  <div
                    className={`inline-flex p-3 ${achievement.iconBg} rounded-xl text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    {achievement.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {achievement.desc}
                  </p>

                  {/* Stats Badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-3 py-1.5 bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent font-bold text-lg`}
                    >
                      {achievement.stats}
                    </span>
                    <span className="px-3 py-1 bg-white/80 text-slate-600 text-xs font-medium rounded-full border border-slate-200">
                      {achievement.category}
                    </span>
                  </div>

                  {/* Animated Underline */}
                  <div className="mt-4 h-1 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${achievement.color} rounded-full`}
                      initial={{ width: "0%" }}
                      animate={{
                        width: hoveredCard === i ? "100%" : "30%",
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Corner Decoration */}
                <div
                  className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${achievement.color} rounded-full opacity-20 group-hover:opacity-30 transition-opacity blur-xl`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Timeline Section */}
        <motion.div variants={itemVariants} className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Our Journey of Excellence
            </h3>
            <p className="text-slate-600">
              A timeline of our proudest moments
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-500 via-orange-500 to-amber-500 rounded-full hidden md:block" />

            <div className="space-y-8">
              {[
                {
                  year: "2024",
                  title: "Record Breaking Year",
                  desc: "Best academic results in school history",
                  side: "left",
                },
                {
                  year: "2023",
                  title: "100% Success",
                  desc: "All students passed with excellent grades",
                  side: "right",
                },
                {
                  year: "2022",
                  title: "Innovation Award",
                  desc: "Recognized for modern teaching methods",
                  side: "left",
                },
                {
                  year: "2021",
                  title: "Digital Transformation",
                  desc: "Successfully adapted to online learning",
                  side: "right",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: item.side === "left" ? -50 : 50 }}
                  animate={
                    achievementsInView
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: item.side === "left" ? -50 : 50 }
                  }
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className={`flex items-center gap-8 ${
                    item.side === "right" ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`flex-1 ${
                      item.side === "right" ? "md:text-right" : ""
                    }`}
                  >
                    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-md hover:shadow-lg transition-all duration-300 inline-block">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-bold mb-3">
                        <Calendar size={14} />
                        {item.year}
                      </span>
                      <h4 className="text-lg font-bold text-slate-800 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden md:flex w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full items-center justify-center shadow-lg shadow-amber-200 flex-shrink-0 z-10">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-3xl p-8 sm:p-10 text-center text-white shadow-xl shadow-amber-200/50 relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-3xl" />

          {/* Floating Trophies */}
          <motion.div
            className="absolute top-4 left-8 opacity-20"
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Trophy size={40} />
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-8 opacity-20"
            animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Award size={50} />
          </motion.div>

          <div className="relative z-10">
            <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-4">
              <Crown className="w-10 h-10" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-black mb-4">
              Be Part of Our Success Story
            </h3>
            <p className="text-amber-100 text-lg max-w-2xl mx-auto mb-6">
              Join Bright Moon School and unlock your potential. Our track
              record speaks for itself!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-amber-600 rounded-xl font-bold hover:bg-amber-50 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <Sparkles className="w-5 h-5" />
                Enroll Now
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white border-2 border-white/30 rounded-xl font-bold hover:bg-white/30 transition-all duration-300"
              >
                View Gallery
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Custom Styles */}
      <style>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}

export default Achievements;