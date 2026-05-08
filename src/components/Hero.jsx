import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Users,
  Award,
  Trophy,
  Star,
  Sparkles,
  GraduationCap,
  BookOpen,
  X,
  Send,
  Loader2,
  Play,
  ArrowRight,
} from "lucide-react";
import emailjs from "emailjs-com";
import { useInView, motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

// Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-orange-400/30 to-amber-400/30 animate-float"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Glowing Orb Component
const GlowingOrb = ({ color, size, position, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${size} ${color}`}
    style={position}
    animate={{
      scale: [1, 1.15, 1],
      opacity: [0.3, 0.5, 0.3],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

function Hero() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-100px" });

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    grade: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const serviceId = "service_dpihwq9";
    const templateId = "template_7ax7w8g";
    const publicKey = "CRSDtCgkpZKZWu3DA";

    emailjs
      .send(serviceId, templateId, formData, publicKey)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "🎉 Application Sent!",
          text: "Your application has been submitted successfully. We'll get back to you soon!",
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          color: "#334155",
          iconColor: "#10b981",
          confirmButtonText: "Awesome!",
          confirmButtonColor: "#f97316",
          showClass: {
            popup: "animate__animated animate__fadeInUp animate__faster",
          },
          customClass: {
            popup: "swal-balanced-popup",
            confirmButton: "swal-balanced-btn",
          },
        });

        setShowModal(false);
        setFormData({ name: "", email: "", grade: "",  number: "",
 message: "" });
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops! Something went wrong",
          text: "Failed to send application. Please try again.",
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          color: "#334155",
          iconColor: "#ef4444",
          confirmButtonText: "Try Again",
          confirmButtonColor: "#ef4444",
          customClass: {
            popup: "swal-balanced-popup",
          },
        });
      })
      .finally(() => setLoading(false));
  };

  const stats = [
    {
      value: 2000,
      suffix: "+",
      label: "Students Enrolled",
      color: "from-blue-500 to-cyan-500",
      iconBg: "bg-blue-500",
      icon: <Users size={24} />,
      description: "Active learners",
    },
    {
      value: 100,
      suffix: "+",
      label: "Expert Teachers",
      color: "from-purple-500 to-pink-500",
      iconBg: "bg-purple-500",
      icon: <Award size={24} />,
      description: "Qualified educators",
    },
    {
      value: 95,
      suffix: "%",
      label: "Success Rate",
      color: "from-emerald-500 to-teal-500",
      iconBg: "bg-emerald-500",
      icon: <Trophy size={24} />,
      description: "Board results",
    },
    {
      value: 30,
      suffix: "+",
      label: "Years Legacy",
      color: "from-orange-500 to-amber-500",
      iconBg: "bg-orange-500",
      icon: <Star size={24} />,
      description: "Of excellence",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-200 via-slate-100 to-orange-50 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Subtle Pattern */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.12) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Glowing Orbs - Balanced */}
        <GlowingOrb
          color="bg-orange-400/25"
          size="w-[450px] h-[450px]"
          position={{ top: "-100px", right: "-50px" }}
          delay={0}
        />
        <GlowingOrb
          color="bg-blue-400/20"
          size="w-[400px] h-[400px]"
          position={{ top: "40%", left: "-100px" }}
          delay={1.5}
        />
        <GlowingOrb
          color="bg-purple-400/15"
          size="w-[350px] h-[350px]"
          position={{ bottom: "-80px", right: "25%" }}
          delay={2.5}
        />
        <GlowingOrb
          color="bg-amber-400/20"
          size="w-[250px] h-[250px]"
          position={{ top: "25%", left: "35%" }}
          delay={1}
        />

        {/* Floating Particles */}
        <FloatingParticles />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-200/50" />
      </div>

      {/* Main Content */}
      <motion.div
        ref={heroRef}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16"
        variants={containerVariants}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="space-y-7">
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm border border-orange-200/60 text-orange-700 rounded-full font-semibold text-sm shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <Sparkles className="w-4 h-4 text-orange-500" />
                Excellence Since 1990
                <span className="px-2 py-0.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full text-xs font-bold">
                  30+ Years
                </span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                <span className="text-slate-700">Bright Moon</span>
                <br />
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent animate-gradient-x">
                    Public High School
                  </span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    viewBox="0 0 300 10"
                    fill="none"
                  >
                    <path
                      d="M2 8C60 3 120 3 150 5C180 7 240 7 298 4"
                      stroke="url(#underline-grad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-draw"
                    />
                    <defs>
                      <linearGradient id="underline-grad">
                        <stop offset="0%" stopColor="#ea580c" />
                        <stop offset="50%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#ea580c" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-lg"
            >
              Nurturing minds, building character, and shaping{" "}
              <span className="text-orange-600 font-semibold">
                tomorrow's leaders
              </span>{" "}
              with excellence in education.
            </motion.p>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <div className="p-2.5 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-sm">
                <MapPin className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Our Location</p>
                <p className="text-slate-700 font-medium">Jhand Road, Mughalabad, Punjab</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setShowModal(true)}
                className="group relative px-7 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-base overflow-hidden shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Apply Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button className="group px-7 py-3.5 bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200/60 rounded-xl font-bold text-base shadow-sm hover:bg-white hover:shadow-md hover:border-orange-200 transition-all duration-300 flex items-center gap-2">
                <div className="p-1.5 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
                  <Play className="w-3.5 h-3.5 text-orange-600" />
                </div>
                Watch Tour
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-5 pt-4"
            >
              <div className="flex -space-x-2.5">
                {[
                  "from-blue-400 to-blue-600",
                  "from-emerald-400 to-emerald-600",
                  "from-purple-400 to-purple-600",
                  "from-orange-400 to-orange-600",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${bg} border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-md`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
                <div className="w-9 h-9 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-600 text-xs font-bold shadow-md">
                  +99
                </div>
              </div>
              <div>
                <p className="text-slate-700 font-semibold text-sm">Join 2000+ Students</p>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-slate-500 text-xs ml-1.5">Trusted by parents</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Principal Card */}
          <motion.div variants={itemVariants} className="relative">
            {/* Decorative Background */}
            <div className="absolute -top-8 -right-8 w-28 h-28 bg-orange-300/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-blue-300/25 rounded-full blur-2xl" />

            {/* Main Card */}
            <div className="relative bg-white/60 backdrop-blur-xl rounded-3xl p-7 border border-white/80 shadow-xl shadow-slate-300/30 overflow-hidden">
              {/* Subtle Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 via-transparent to-blue-50/40" />

              {/* Corner Decorations */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-200/40 to-transparent rounded-bl-[60px]" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-200/30 to-transparent rounded-tr-[50px]" />

              <div className="relative text-center space-y-5">
                {/* Profile Image */}
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 rounded-full animate-spin-slow opacity-60 blur-[2px] scale-[1.08]" />
                  <div className="relative p-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 rounded-full">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
                      alt="Principal"
                      className="w-32 h-32 rounded-full object-cover bg-slate-100 border-[3px] border-white"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 p-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-lg border-2 border-white">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Principal Info */}
                <div className="space-y-0.5">
                  <h3 className="text-xl font-bold text-slate-800">
                    Dr. Ahmad Khan
                  </h3>
                  <p className="text-orange-600 font-semibold text-sm">Principal</p>
                </div>

                {/* Quote */}
                <div className="relative bg-gradient-to-r from-slate-50 to-orange-50/50 rounded-xl p-4 border border-slate-100">
                  <div className="absolute -left-1 -top-2 text-4xl text-orange-400/50 font-serif leading-none">
                    "
                  </div>
                  <p className="text-slate-600 italic text-sm px-3 leading-relaxed">
                    Education is the passport to the future, for tomorrow
                    belongs to those who prepare for it today.
                  </p>
                  <div className="absolute -right-1 -bottom-2 text-4xl text-orange-400/50 font-serif leading-none">
                    "
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {[
                    { value: "Ph.D", label: "Education", color: "text-blue-600" },
                    { value: "25+", label: "Years Exp", color: "text-purple-600" },
                    { value: "50+", label: "Awards", color: "text-orange-600" },
                  ].map((stat, i) => (
                    <div
                      key={i}
                      className="p-2.5 bg-white/70 rounded-xl border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-300"
                    >
                      <p className={`text-base font-bold ${stat.color}`}>
                        {stat.value}
                      </p>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Badge - Right */}
            <motion.div
              className="absolute -right-3 top-1/4 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold text-sm shadow-lg shadow-emerald-500/30 flex items-center gap-1.5"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Trophy className="w-3.5 h-3.5" />
              Top Rated
            </motion.div>

            {/* Floating Badge - Left */}
            <motion.div
              className="absolute -left-3 bottom-1/4 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-500/30 flex items-center gap-1.5"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              BISE Affiliated
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-20"
          variants={containerVariants}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-white/80 overflow-hidden cursor-pointer shadow-md shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300"
            >
              {/* Subtle Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              {/* Content */}
              <div className="relative space-y-3">
                {/* Icon */}
                <div className={`inline-flex p-2.5 ${stat.iconBg} rounded-xl shadow-md`}>
                  <span className="text-white">{stat.icon}</span>
                </div>

                {/* Value */}
                <div className={`text-3xl sm:text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    duration={2000}
                  />
                </div>

                {/* Label */}
                <div>
                  <p className="text-slate-700 font-semibold text-sm">{stat.label}</p>
                  <p className="text-slate-500 text-xs">{stat.description}</p>
                </div>
              </div>

              {/* Corner Decoration */}
              <div className={`absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-br ${stat.color} rounded-full opacity-10 group-hover:opacity-20 transition-opacity blur-lg`} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-800/40 backdrop-blur-sm flex justify-center items-center p-4 z-50"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative bg-gradient-to-br from-white to-slate-50 border border-slate-200/80 rounded-2xl p-7 max-w-md w-full shadow-2xl shadow-slate-400/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background Decorations */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-100/60 to-transparent rounded-bl-[80px]" />
              <div className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-blue-100/50 to-transparent rounded-tr-[70px]" />

              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute right-3 top-3 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="relative text-center mb-6">
                <div className="inline-flex p-3.5 bg-gradient-to-br from-orange-100 to-amber-50 rounded-xl border border-orange-200/60 mb-3 shadow-sm">
                  <GraduationCap className="w-7 h-7 text-orange-600" />
                </div>
                <h2 className="text-2xl font-black bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  Apply Now
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Start your journey to excellence
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="relative space-y-3.5">
                {[
                  { name: "name", placeholder: "Full Name", type: "text" },
                    { name: "number", placeholder: "Phone Number", type: "tel" },

                  { name: "email", placeholder: "Email Address", type: "email" },
                  { name: "grade", placeholder: "Grade/Class", type: "text" },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <input
                      className={`w-full p-3.5 bg-white text-slate-700 border-2 rounded-xl placeholder-slate-400 outline-none transition-all duration-200 ${
                        focusedField === field.name
                          ? "border-orange-400 shadow-md shadow-orange-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      onFocus={() => setFocusedField(field.name)}
                      onBlur={() => setFocusedField(null)}
                      required
                    />
                  </div>
                ))}

                <div className="relative">
                  <textarea
                    className={`w-full p-3.5 bg-white text-slate-700 border-2 rounded-xl placeholder-slate-400 outline-none resize-none h-24 transition-all duration-200 ${
                      focusedField === "message"
                        ? "border-orange-400 shadow-md shadow-orange-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full p-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-orange-200 hover:scale-[1.02] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Application
                    </>
                  )}
                </button>
              </form>

              {/* Footer */}
              <p className="text-center text-slate-400 text-xs mt-4">
                We'll get back to you within 24 hours ✨
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Styles */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-15px); opacity: 0.8; }
        }
        .animate-float {
          animation: float linear infinite;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        .animate-draw {
          stroke-dasharray: 300;
          stroke-dashoffset: 300;
          animation: draw 1.2s ease forwards 0.4s;
        }
        
        .swal-balanced-popup {
          border-radius: 20px !important;
          border: 1px solid rgba(226, 232, 240, 0.8) !important;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.1) !important;
        }
        
        .swal-balanced-btn {
          background: linear-gradient(to right, #f97316, #f59e0b) !important;
          border-radius: 10px !important;
          font-weight: 700 !important;
          padding: 10px 28px !important;
          box-shadow: 0 8px 20px -5px rgba(249, 115, 22, 0.35) !important;
        }
      `}</style>
    </div>
  );
}

export default Hero;