import React, { useRef, useState } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BookOpen,
  Users,
  Trophy,
  Microscope,
  Palette,
  Globe,
  GraduationCap,
  Sparkles,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Target,
  Heart,
  Shield,
  Clock,
  Star,
} from "lucide-react";

function Services() {
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const [hoveredService, setHoveredService] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All Services" },
    { id: "academic", label: "Academic" },
    { id: "facilities", label: "Facilities" },
    { id: "extra", label: "Extra-Curricular" },
  ];

  const services = [
    {
      icon: <BookOpen size={28} />,
      title: "Academic Excellence",
      desc: "Comprehensive curriculum with focus on STEM and humanities, designed to prepare students for future success.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconBg: "bg-blue-500",
      category: "academic",
      features: ["STEM Programs", "Humanities Focus", "Critical Thinking"],
      stats: "98% Pass Rate",
    },
    {
      icon: <Users size={28} />,
      title: "Experienced Faculty",
      desc: "Highly qualified and passionate teachers dedicated to nurturing every student's unique potential.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      iconBg: "bg-purple-500",
      category: "academic",
      features: ["Qualified Teachers", "Personal Attention", "Mentorship"],
      stats: "100+ Educators",
    },
    {
      icon: <Microscope size={28} />,
      title: "Modern Science Labs",
      desc: "State-of-the-art laboratories equipped with latest technology for physics, chemistry, and biology.",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      iconBg: "bg-emerald-500",
      category: "facilities",
      features: ["Physics Lab", "Chemistry Lab", "Biology Lab"],
      stats: "3 Modern Labs",
    },
    {
      icon: <Palette size={28} />,
      title: "Arts & Culture",
      desc: "Rich programs in music, dance, drama, and visual arts to develop creative expression and talent.",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
      iconBg: "bg-rose-500",
      category: "extra",
      features: ["Music Classes", "Art Studio", "Drama Club"],
      stats: "15+ Activities",
    },
    {
      icon: <Trophy size={28} />,
      title: "Sports Facilities",
      desc: "Modern sports complex with multiple facilities for cricket, football, basketball, and indoor games.",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      iconBg: "bg-amber-500",
      category: "facilities",
      features: ["Cricket Ground", "Football Field", "Indoor Sports"],
      stats: "5+ Sports",
    },
    {
      icon: <Globe size={28} />,
      title: "Global Exposure",
      desc: "International programs and partnerships to prepare students for success in the global community.",
      color: "from-indigo-500 to-violet-500",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      iconBg: "bg-indigo-500",
      category: "academic",
      features: ["Exchange Programs", "Global Curriculum", "Language Skills"],
      stats: "Global Ready",
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Career Guidance",
      desc: "Professional counseling and guidance to help students make informed decisions about their future.",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      iconBg: "bg-cyan-500",
      category: "academic",
      features: ["Career Counseling", "University Prep", "Skill Development"],
      stats: "100% Guidance",
    },
    {
      icon: <Shield size={28} />,
      title: "Safe Environment",
      desc: "Secure campus with modern safety measures ensuring a protected learning environment for all students.",
      color: "from-slate-500 to-gray-600",
      bgColor: "bg-slate-50",
      borderColor: "border-slate-200",
      iconBg: "bg-slate-500",
      category: "facilities",
      features: ["CCTV Surveillance", "Trained Staff", "Emergency Protocols"],
      stats: "24/7 Security",
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Smart Classrooms",
      desc: "Technology-enabled classrooms with digital boards and modern teaching aids for interactive learning.",
      color: "from-yellow-500 to-amber-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      iconBg: "bg-yellow-500",
      category: "facilities",
      features: ["Digital Boards", "Projectors", "E-Learning"],
      stats: "100% Digital",
    },
  ];

  const filteredServices =
    activeTab === "all"
      ? services
      : services.filter((s) => s.category === activeTab);

  const whyChooseUs = [
    { icon: <Target size={20} />, title: "Result Oriented", desc: "Focus on achieving best outcomes" },
    { icon: <Heart size={20} />, title: "Student Centric", desc: "Every student matters to us" },
    { icon: <Clock size={20} />, title: "30+ Years Legacy", desc: "Trusted educational excellence" },
    { icon: <Award size={20} />, title: "Award Winning", desc: "Recognized for quality education" },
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
      id="services"
      ref={servicesRef}
      className="py-20 bg-gradient-to-br from-slate-100 via-white to-blue-50/30 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl -top-48 -left-48" />
        <div className="absolute w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-3xl top-1/2 -right-48" />
        <div className="absolute w-[350px] h-[350px] bg-orange-200/15 rounded-full blur-3xl bottom-0 left-1/3" />

        {/* Floating Elements */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.08) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={servicesInView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-200/60 text-orange-600 rounded-full font-semibold text-sm shadow-sm mb-4">
            <Sparkles className="w-4 h-4" />
            What We Offer
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
            <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive educational services designed to support every aspect
            of student development and academic success
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-200"
                  : "bg-white/80 text-slate-600 border border-slate-200 hover:border-orange-200 hover:bg-orange-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, i) => (
              <motion.div
                key={service.title}
                layout
                variants={itemVariants}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                className={`group relative ${service.bgColor} backdrop-blur-sm rounded-2xl p-6 border ${service.borderColor} hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden cursor-pointer`}
              >
                {/* Hover Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Stats Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/80 backdrop-blur-sm text-slate-600 text-xs font-bold rounded-full border border-slate-200 shadow-sm">
                  {service.stats}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 ${service.iconBg} rounded-2xl text-white mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                  >
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-slate-900 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle
                          size={14}
                          className={`flex-shrink-0 ${
                            service.iconBg === "bg-blue-500"
                              ? "text-blue-500"
                              : service.iconBg === "bg-purple-500"
                              ? "text-purple-500"
                              : service.iconBg === "bg-emerald-500"
                              ? "text-emerald-500"
                              : service.iconBg === "bg-rose-500"
                              ? "text-rose-500"
                              : service.iconBg === "bg-amber-500"
                              ? "text-amber-500"
                              : service.iconBg === "bg-indigo-500"
                              ? "text-indigo-500"
                              : service.iconBg === "bg-cyan-500"
                              ? "text-cyan-500"
                              : service.iconBg === "bg-yellow-500"
                              ? "text-yellow-500"
                              : "text-slate-500"
                          }`}
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <a
                    href="#"
                    className={`inline-flex items-center gap-1 text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:gap-2 transition-all duration-300`}
                  >
                    Learn More
                    <ChevronRight size={16} className="text-current" />
                  </a>
                </div>

                {/* Animated Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${service.color}`}
                    initial={{ width: "0%" }}
                    animate={{
                      width: hoveredService === i ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                {/* Corner Decoration */}
                <div
                  className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${service.color} rounded-full opacity-20 group-hover:opacity-30 transition-opacity blur-xl`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div variants={itemVariants} className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Bright Moon?
              </span>
            </h3>
            <p className="text-slate-600">
              What sets us apart from the rest
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 text-center hover:shadow-lg hover:border-orange-200 transition-all duration-300 group"
              >
                <div className="inline-flex p-3 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl text-orange-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-800 mb-1">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Steps */}
        <motion.div variants={itemVariants} className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              Our Education Process
            </h3>
            <p className="text-slate-600">
              How we nurture students towards excellence
            </p>
          </div>

          <div className="relative">
            {/* Connection Line - Desktop */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-orange-200 via-amber-300 to-orange-200 -translate-y-1/2 hidden lg:block rounded-full" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Enrollment",
                  desc: "Simple admission process with guidance",
                  icon: <BookOpen size={24} />,
                },
                {
                  step: "02",
                  title: "Assessment",
                  desc: "Understand each student's needs",
                  icon: <Target size={24} />,
                },
                {
                  step: "03",
                  title: "Learning",
                  desc: "Interactive and engaging education",
                  icon: <Lightbulb size={24} />,
                },
                {
                  step: "04",
                  title: "Achievement",
                  desc: "Celebrate success and growth",
                  icon: <Trophy size={24} />,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    servicesInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative"
                >
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 text-center hover:shadow-xl hover:border-orange-200 transition-all duration-300 relative z-10 group">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {item.step}
                    </div>

                    {/* Icon */}
                    <div className="inline-flex p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl text-orange-500 mb-4 mt-4 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>

                    <h4 className="text-lg font-bold text-slate-800 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 rounded-3xl p-8 sm:p-10 relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-3xl" />

          {/* Floating Icons */}
          <motion.div
            className="absolute top-6 left-8 text-white/20"
            animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <BookOpen size={40} />
          </motion.div>
          <motion.div
            className="absolute bottom-6 right-8 text-white/20"
            animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <GraduationCap size={50} />
          </motion.div>

          <div className="relative z-10 text-center text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-4">
              <Star className="w-4 h-4 fill-white" />
              Excellence in Education
            </div>

            <h3 className="text-3xl sm:text-4xl font-black mb-4">
              Ready to Join Our School?
            </h3>
            <p className="text-orange-100 text-lg max-w-2xl mx-auto mb-8">
              Give your child the gift of quality education. Enroll today and
              watch them grow into tomorrow's leaders!
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 rounded-xl font-bold hover:bg-orange-50 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <Sparkles className="w-5 h-5" />
                Apply Now
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white border-2 border-white/30 rounded-xl font-bold hover:bg-white/30 transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Services;