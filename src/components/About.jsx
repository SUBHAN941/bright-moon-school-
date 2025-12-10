import React, { useRef, useState } from "react";
import {
  Award,
  Target,
  Eye,
  Heart,
  Users,
  Trophy,
  Sparkles,
  BookOpen,
  GraduationCap,
  Star,
  ChevronRight,
  CheckCircle,
  Quote,
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Shield,
  Lightbulb,
  Compass,
} from "lucide-react";
import { useInView, motion } from "framer-motion";

function About() {
  const aboutRef = useRef(null);
  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("mission");

  const tabs = [
    { id: "mission", label: "Our Mission", icon: <Target size={18} /> },
    { id: "vision", label: "Our Vision", icon: <Eye size={18} /> },
    { id: "history", label: "Our History", icon: <Calendar size={18} /> },
  ];

  const tabContent = {
    mission: {
      title: "Our Mission",
      subtitle: "What Drives Us Forward",
      icon: <Target size={32} />,
      color: "from-blue-500 to-cyan-500",
      description:
        "To provide a nurturing and stimulating environment where students can achieve academic excellence, develop strong character, and become responsible global citizens prepared for the challenges of tomorrow.",
      points: [
        "Foster academic excellence through innovative teaching",
        "Develop well-rounded individuals with strong moral values",
        "Create a safe and inclusive learning environment",
        "Prepare students for future leadership roles",
      ],
    },
    vision: {
      title: "Our Vision",
      subtitle: "Where We're Heading",
      icon: <Eye size={32} />,
      color: "from-emerald-500 to-teal-500",
      description:
        "To be recognized as a leading educational institution that empowers students to excel in an ever-changing world, setting benchmarks in quality education and holistic development.",
      points: [
        "Be the region's most trusted educational institution",
        "Pioneer innovative teaching methodologies",
        "Produce future leaders and change-makers",
        "Build a global community of successful alumni",
      ],
    },
    history: {
      title: "Our History",
      subtitle: "30+ Years of Excellence",
      icon: <Calendar size={32} />,
      color: "from-amber-500 to-orange-500",
      description:
        "Founded in 1990, Bright Moon School has been a beacon of quality education for over three decades. What started as a small institution has grown into one of the region's most respected schools.",
      points: [
        "Established in 1990 with a vision for excellence",
        "Expanded to modern campus in 2005",
        "Introduced digital learning in 2015",
        "Continuing to innovate and lead in education",
      ],
    },
  };

  const values = [
    {
      icon: <Heart size={28} />,
      title: "Integrity",
      desc: "We uphold honesty, transparency, and ethical behavior in everything we do.",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
    },
    {
      icon: <Users size={28} />,
      title: "Respect",
      desc: "We value diversity and treat every individual with dignity and kindness.",
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      icon: <Trophy size={28} />,
      title: "Excellence",
      desc: "We pursue the highest standards and encourage students to reach their full potential.",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Innovation",
      desc: "We embrace new ideas and modern teaching methods to enhance learning.",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
    },
    {
      icon: <Shield size={28} />,
      title: "Safety",
      desc: "We provide a secure and nurturing environment for all students.",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
    {
      icon: <Compass size={28} />,
      title: "Leadership",
      desc: "We develop future leaders with strong character and vision.",
      color: "from-indigo-500 to-violet-500",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
    },
  ];

  const stats = [
    { value: "1990", label: "Established", icon: <Calendar size={20} /> },
    { value: "2000+", label: "Students", icon: <Users size={20} /> },
    { value: "100+", label: "Teachers", icon: <GraduationCap size={20} /> },
    { value: "50+", label: "Awards", icon: <Trophy size={20} /> },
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
      id="about"
      ref={aboutRef}
      className="py-20 bg-gradient-to-br from-slate-100 via-white to-orange-50/30 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl -top-48 -right-48" />
        <div className="absolute w-[400px] h-[400px] bg-orange-200/20 rounded-full blur-3xl bottom-0 -left-48" />
        <div className="absolute w-[300px] h-[300px] bg-purple-200/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.08) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating Elements */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Star
              size={8 + Math.random() * 8}
              className="text-orange-400/30 fill-orange-400/30"
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={aboutInView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-200/60 text-orange-600 rounded-full font-semibold text-sm shadow-sm mb-4">
            <BookOpen className="w-4 h-4" />
            Know About Us
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Bright Moon School
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
            <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Committed to excellence in education and character development since 1990,
            shaping young minds into tomorrow's leaders.
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/60 text-center shadow-sm hover:shadow-lg hover:border-orange-200 transition-all duration-300 group"
            >
              <div className="inline-flex p-2.5 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl text-orange-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content - Mission/Vision/History */}
        <motion.div variants={itemVariants} className="mb-20">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-200"
                    : "bg-white/80 text-slate-600 border border-slate-200 hover:border-orange-200 hover:bg-orange-50"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            {/* Left Content */}
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/60 shadow-lg">
              <div
                className={`inline-flex p-4 bg-gradient-to-br ${tabContent[activeTab].color} rounded-2xl text-white mb-6 shadow-lg`}
              >
                {tabContent[activeTab].icon}
              </div>

              <h3 className="text-3xl font-black text-slate-800 mb-2">
                {tabContent[activeTab].title}
              </h3>
              <p className="text-orange-600 font-semibold mb-4">
                {tabContent[activeTab].subtitle}
              </p>

              <p className="text-slate-600 leading-relaxed mb-6">
                {tabContent[activeTab].description}
              </p>

              <div className="space-y-3">
                {tabContent[activeTab].points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="p-1 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full mt-0.5">
                      <CheckCircle size={14} className="text-white" />
                    </div>
                    <p className="text-slate-700 text-sm">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image/Visual */}
            <div className="relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-orange-200/40 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-200/40 rounded-full blur-2xl" />

              <div className="relative bg-gradient-to-br from-orange-100 to-amber-50 rounded-3xl p-8 border border-orange-200/50 overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-300/30 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-amber-300/30 to-transparent rounded-tr-full" />

                {/* Quote Card */}
                <div className="relative text-center">
                  <Quote className="w-12 h-12 text-orange-400/50 mx-auto mb-4" />
                  
                  <p className="text-slate-700 text-lg italic leading-relaxed mb-6">
                    "Education is not the filling of a pail, but the lighting of a fire.
                    At Bright Moon, we ignite the passion for learning."
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      AK
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Dr. Ahmad Khan</p>
                      <p className="text-orange-600 text-sm">Principal</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <motion.div
                  className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-orange-600 shadow-md flex items-center gap-1"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Award size={12} />
                  30+ Years
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-emerald-600 shadow-md flex items-center gap-1"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <Trophy size={12} />
                  Excellence
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Core Values Section */}
        <motion.div variants={itemVariants}>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              Our Core{" "}
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Values
              </span>
            </h3>
            <p className="text-slate-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className={`group relative ${value.bgColor} backdrop-blur-sm rounded-2xl p-6 border ${value.borderColor} hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer`}
              >
                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10 text-center">
                  <div
                    className={`inline-flex p-4 bg-gradient-to-br ${value.color} rounded-2xl text-white mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                  >
                    {value.icon}
                  </div>

                  <h4 className="text-xl font-bold text-slate-800 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>

                {/* Corner Decoration */}
                <div
                  className={`absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-br ${value.color} rounded-full opacity-20 group-hover:opacity-30 transition-opacity blur-xl`}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* School Info Cards */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid md:grid-cols-2 gap-6"
        >
          {/* Location Card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-md hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white shadow-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-1">
                  Our Location
                </h4>
                <p className="text-slate-600 text-sm mb-3">
                  Jhand Road, Ameen Town, Street No. 3<br />
                  Mughalabad, Punjab, Pakistan
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-blue-600 font-semibold text-sm hover:gap-2 transition-all duration-300"
                >
                  Get Directions
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-md hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white shadow-lg">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-1">
                  Get in Touch
                </h4>
                <p className="text-slate-600 text-sm mb-1">
                  Phone: +92 300 1234567
                </p>
                <p className="text-slate-600 text-sm mb-3">
                  Email: info@brightmoon.edu.pk
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-emerald-600 font-semibold text-sm hover:gap-2 transition-all duration-300"
                >
                  Contact Us
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-3xl p-8 sm:p-10 text-center text-white relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl" />

          {/* Floating Icons */}
          <motion.div
            className="absolute top-6 left-8 text-white/10"
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <BookOpen size={40} />
          </motion.div>
          <motion.div
            className="absolute bottom-6 right-8 text-white/10"
            animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <GraduationCap size={50} />
          </motion.div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              Join Our Family
            </div>

            <h3 className="text-3xl sm:text-4xl font-black mb-4">
              Ready to Begin the Journey?
            </h3>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Give your child the education they deserve. Join the Bright Moon
              family and watch them shine!
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5" />
                Apply Now
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all duration-300"
              >
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default About;