import React, { useRef, useState } from "react";
import { useInView, motion, AnimatePresence } from "framer-motion";
import {
  Users,
  GraduationCap,
  Award,
  BookOpen,
  Clock,
  Mail,
  ChevronRight,
  Sparkles,
  Star,
  Quote,
  Heart,
  Target,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

function Staff() {
  const staffRef = useRef(null);
  const staffInView = useInView(staffRef, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Staff" },
    { id: "science", label: "Science" },
    { id: "arts", label: "Arts & Languages" },
    { id: "admin", label: "Administration" },
  ];

  const staff = [
    {
      name: "Ms. Fatima Ahmed",
      position: "Head Teacher - Science",
      qualification: "M.Sc. Physics, B.Ed",
      experience: "12 years",
      initial: "FA",
      department: "science",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      subjects: ["Physics", "General Science"],
      achievements: "Best Teacher Award 2023",
    },
    {
      name: "Ms. Ayesha Khan",
      position: "Senior Teacher - Mathematics",
      qualification: "M.Sc. Mathematics, B.Ed",
      experience: "10 years",
      initial: "AK",
      department: "science",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      subjects: ["Mathematics", "Statistics"],
      achievements: "100% Pass Rate",
    },
    {
      name: "Ms. Zainab Ali",
      position: "English & Urdu Teacher",
      qualification: "M.A. English Literature",
      experience: "8 years",
      initial: "ZA",
      department: "arts",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      subjects: ["English", "Urdu"],
      achievements: "Drama Club Head",
    },
    {
      name: "Ms. Sana Mahmood",
      position: "Islamic Studies Teacher",
      qualification: "M.A. Islamiat, Hifz-e-Quran",
      experience: "9 years",
      initial: "SM",
      department: "arts",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      subjects: ["Islamiat", "Quran"],
      achievements: "Quran Competition Coach",
    },
    {
      name: "Ms. Rabia Nasir",
      position: "Primary Coordinator",
      qualification: "B.Ed, Montessori Diploma",
      experience: "7 years",
      initial: "RN",
      department: "admin",
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
      subjects: ["Primary Education", "Child Development"],
      achievements: "Early Learning Specialist",
    },
    {
      name: "Ms. Hina Tariq",
      position: "Computer Science Teacher",
      qualification: "B.Sc. Computer Science",
      experience: "5 years",
      initial: "HT",
      department: "science",
      color: "from-indigo-500 to-violet-500",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      subjects: ["Computer Science", "IT"],
      achievements: "Tech Club Incharge",
    },
    {
      name: "Ms. Nadia Hussain",
      position: "Arts & Craft Teacher",
      qualification: "B.F.A, M.Ed",
      experience: "6 years",
      initial: "NH",
      department: "arts",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      subjects: ["Arts", "Craft", "Drawing"],
      achievements: "Art Exhibition Winner",
    },
    {
      name: "Ms. Sara Malik",
      position: "Physical Education",
      qualification: "B.P.Ed, Sports Management",
      experience: "4 years",
      initial: "SM",
      department: "admin",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      subjects: ["P.E.", "Sports"],
      achievements: "Sports Day Organizer",
    },
  ];

  const filteredStaff =
    activeFilter === "all"
      ? staff
      : staff.filter((s) => s.department === activeFilter);

  const stats = [
    { value: "100+", label: "Teachers", icon: <Users size={20} /> },
    { value: "15+", label: "Subjects", icon: <BookOpen size={20} /> },
    { value: "10+", label: "Years Avg Exp", icon: <Clock size={20} /> },
    { value: "50+", label: "Awards Won", icon: <Award size={20} /> },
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
      id="staff"
      ref={staffRef}
      className="py-20 bg-gradient-to-br from-slate-100 via-white to-purple-50/30 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-3xl -top-48 -right-48" />
        <div className="absolute w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-3xl bottom-0 -left-48" />
        <div className="absolute w-[300px] h-[300px] bg-orange-200/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.08) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Floating Elements */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Star
              size={8 + Math.random() * 8}
              className="text-purple-400/30 fill-purple-400/30"
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={staffInView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-200/60 text-orange-600 rounded-full font-semibold text-sm shadow-sm mb-4">
            <Users className="w-4 h-4" />
            Meet Our Team
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
            Our Dedicated{" "}
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Staff
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
            <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Meet our team of highly qualified and passionate educators dedicated
            to nurturing every student's potential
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

        {/* Filter Tabs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-200"
                  : "bg-white/80 text-slate-600 border border-slate-200 hover:border-orange-200 hover:bg-orange-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Staff Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          <AnimatePresence mode="popLayout">
            {filteredStaff.map((member, i) => (
              <motion.div
                key={member.name}
                layout
                variants={itemVariants}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative ${member.bgColor} backdrop-blur-sm rounded-2xl p-6 border ${member.borderColor} hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden cursor-pointer`}
              >
                {/* Hover Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10 text-center">
                  {/* Avatar */}
                  <div className="relative inline-block mb-4">
                    <div
                      className={`w-20 h-20 mx-auto bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                    >
                      {member.initial}
                    </div>
                    {/* Online Indicator */}
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                      <CheckCircle size={10} className="text-white" />
                    </div>
                  </div>

                  {/* Name & Position */}
                  <h3 className="text-lg font-bold text-slate-800 mb-1">
                    {member.name}
                  </h3>
                  <p
                    className={`text-sm font-semibold bg-gradient-to-r ${member.color} bg-clip-text text-transparent mb-3`}
                  >
                    {member.position}
                  </p>

                  {/* Qualification Badge */}
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/80 rounded-full text-xs text-slate-600 border border-slate-200">
                      <GraduationCap size={12} />
                      {member.qualification}
                    </span>
                  </div>

                  {/* Experience */}
                  <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mb-3">
                    <Clock size={14} />
                    <span>{member.experience} Experience</span>
                  </div>

                  {/* Subjects */}
                  <div className="flex flex-wrap justify-center gap-1 mb-3">
                    {member.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 bg-gradient-to-r ${member.color} text-white text-xs rounded-full`}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>

                  {/* Achievement */}
                  <div className="flex items-center justify-center gap-1 text-amber-600 text-xs font-medium">
                    <Award size={12} />
                    {member.achievements}
                  </div>

                  {/* Hover Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: hoveredCard === i ? 1 : 0,
                      y: hoveredCard === i ? 0 : 10,
                    }}
                    className="mt-4 pt-4 border-t border-slate-200"
                  >
                    <button
                      className={`w-full py-2 bg-gradient-to-r ${member.color} text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-300`}
                    >
                      View Profile
                    </button>
                  </motion.div>
                </div>

                {/* Corner Decoration */}
                <div
                  className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${member.color} rounded-full opacity-20 group-hover:opacity-30 transition-opacity blur-xl`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Principal Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/60 shadow-lg overflow-hidden relative"
        >
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-100/50 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-amber-100/50 to-transparent rounded-tr-full" />

          <div className="relative grid md:grid-cols-3 gap-8 items-center">
            {/* Principal Image */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur-md opacity-50" />
                <div className="relative w-40 h-40 mx-auto bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-xl">
                  AK
                </div>
                <div className="absolute -bottom-2 -right-2 p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-lg">
                  <Award className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mt-4">
                Dr. Ahmad Khan
              </h3>
              <p className="text-orange-600 font-semibold">Principal</p>
            </div>

            {/* Principal Info */}
            <div className="md:col-span-2">
              <div className="flex items-start gap-3 mb-4">
                <Quote className="w-8 h-8 text-orange-400/50 flex-shrink-0" />
                <p className="text-slate-600 italic text-lg leading-relaxed">
                  "Education is not just about academics; it's about building
                  character, instilling values, and preparing students for life's
                  challenges. At Bright Moon, we nurture not just students, but
                  future leaders."
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: "Ph.D Education", icon: <GraduationCap size={16} /> },
                  { label: "25+ Years Experience", icon: <Clock size={16} /> },
                  { label: "50+ Awards", icon: <Award size={16} /> },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100"
                  >
                    <div className="text-orange-500">{item.icon}</div>
                    <span className="text-slate-700 text-sm font-medium">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Our Staff Section */}
        <motion.div variants={itemVariants} className="mt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              Why Our{" "}
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Teachers Excel
              </span>
            </h3>
            <p className="text-slate-600">What makes our educators special</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <GraduationCap size={24} />,
                title: "Highly Qualified",
                desc: "All teachers hold advanced degrees",
              },
              {
                icon: <Heart size={24} />,
                title: "Passionate",
                desc: "Dedicated to student success",
              },
              {
                icon: <Target size={24} />,
                title: "Result Oriented",
                desc: "Focus on academic excellence",
              },
              {
                icon: <Users size={24} />,
                title: "Student-Friendly",
                desc: "Approachable and supportive",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 text-center hover:shadow-lg hover:border-orange-200 transition-all duration-300 group"
              >
                <div className="inline-flex p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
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

        {/* CTA Section */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 rounded-3xl p-8 sm:p-10 text-center text-white relative overflow-hidden"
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
            <GraduationCap size={40} />
          </motion.div>
          <motion.div
            className="absolute bottom-6 right-8 text-white/20"
            animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Award size={50} />
          </motion.div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              Join Our Team
            </div>

            <h3 className="text-3xl sm:text-4xl font-black mb-4">
              Want to Join Our Staff?
            </h3>
            <p className="text-orange-100 text-lg max-w-2xl mx-auto mb-8">
              We're always looking for passionate educators to join our mission of
              excellence in education.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 rounded-xl font-bold hover:bg-orange-50 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <Mail className="w-5 h-5" />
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

export default Staff;