import React, { useRef, useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  ChevronRight,
  ExternalLink,
  Loader2,
  CheckCircle,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
  Sparkles,
  Building,
  Calendar,
} from "lucide-react";
import { useInView, motion } from "framer-motion";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";

function Contact() {
  const contactRef = useRef(null);
  const contactInView = useInView(contactRef, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending - replace with your emailjs config
    setTimeout(() => {
      Swal.fire({
        icon: "success",
        title: "Message Sent! 🎉",
        text: "We'll get back to you within 24 hours.",
        background: "#ffffff",
        color: "#334155",
        confirmButtonColor: "#f97316",
        customClass: {
          popup: "rounded-2xl shadow-xl",
        },
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      content: "Jhand Road, Ameen Town, Street No. 3",
      subtitle: "Mughalabad, Punjab",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
      iconBg: "bg-blue-500",
      action: "Get Directions",
      link: "#",
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      content: "+92 300 1234567",
      subtitle: "Mon - Sat, 8AM - 2PM",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-100",
      iconBg: "bg-emerald-500",
      action: "Call Now",
      link: "tel:+923001234567",
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      content: "info@brightmoon.edu.pk",
      subtitle: "We reply within 24 hours",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100",
      iconBg: "bg-purple-500",
      action: "Send Email",
      link: "mailto:info@brightmoon.edu.pk",
    },
    {
      icon: <Clock size={24} />,
      title: "Office Hours",
      content: "Mon - Fri: 8AM - 2PM",
      subtitle: "Sat: 8AM - 12PM",
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-100",
      iconBg: "bg-orange-500",
      action: "View Schedule",
      link: "#",
    },
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, label: "Facebook", color: "hover:bg-blue-500", link: "#" },
    { icon: <Instagram size={20} />, label: "Instagram", color: "hover:bg-pink-500", link: "#" },
    { icon: <Twitter size={20} />, label: "Twitter", color: "hover:bg-sky-500", link: "#" },
    { icon: <Youtube size={20} />, label: "Youtube", color: "hover:bg-red-500", link: "#" },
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
      id="contact"
      ref={contactRef}
      className="py-20 bg-gradient-to-br from-slate-100 via-white to-orange-50/50 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute w-[500px] h-[500px] bg-orange-200/30 rounded-full blur-3xl -top-48 -right-48" />
        <div className="absolute w-[400px] h-[400px] bg-blue-200/30 rounded-full blur-3xl bottom-0 -left-48" />
        <div className="absolute w-[300px] h-[300px] bg-purple-200/20 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.1) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={contactInView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-orange-200/60 text-orange-600 rounded-full font-semibold text-sm shadow-sm mb-4">
            <MessageCircle className="w-4 h-4" />
            Get In Touch
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mb-4">
            Let's Start a{" "}
            <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
            <div className="w-20 h-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
            <div className="w-12 h-1 bg-slate-300 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions about admissions or want to learn more about our programs? 
            We'd love to hear from you!
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16"
        >
          {contactInfo.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative ${item.bgColor} backdrop-blur-sm rounded-2xl p-6 border ${item.borderColor} hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              {/* Icon */}
              <div className={`inline-flex p-3 ${item.iconBg} rounded-xl text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-slate-800 mb-1">{item.title}</h3>
              <p className="text-slate-700 font-medium text-sm">{item.content}</p>
              <p className="text-slate-500 text-xs mt-1">{item.subtitle}</p>

              {/* Action Link */}
              <a
                href={item.link}
                className={`inline-flex items-center gap-1 mt-4 text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent group-hover:gap-2 transition-all duration-300`}
              >
                {item.action}
                <ChevronRight className="w-4 h-4 text-current opacity-70" />
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/60 shadow-xl shadow-slate-200/30"
          >
            {/* Form Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl text-white shadow-lg">
                <Send size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800">Send us a Message</h3>
                <p className="text-slate-500 text-sm">Fill out the form and we'll respond shortly</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name & Email Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="John Doe"
                    required
                    className={`w-full p-3.5 bg-white border-2 rounded-xl text-slate-700 placeholder-slate-400 outline-none transition-all duration-200 ${
                      focusedField === "name"
                        ? "border-orange-400 shadow-md shadow-orange-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="john@example.com"
                    required
                    className={`w-full p-3.5 bg-white border-2 rounded-xl text-slate-700 placeholder-slate-400 outline-none transition-all duration-200 ${
                      focusedField === "email"
                        ? "border-orange-400 shadow-md shadow-orange-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>
              </div>

              {/* Phone & Subject Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="+92 300 1234567"
                    className={`w-full p-3.5 bg-white border-2 rounded-xl text-slate-700 placeholder-slate-400 outline-none transition-all duration-200 ${
                      focusedField === "phone"
                        ? "border-orange-400 shadow-md shadow-orange-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full p-3.5 bg-white border-2 rounded-xl text-slate-700 outline-none transition-all duration-200 appearance-none cursor-pointer ${
                      focusedField === "subject"
                        ? "border-orange-400 shadow-md shadow-orange-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <option value="">Select a subject</option>
                    <option value="admission">Admission Inquiry</option>
                    <option value="fees">Fee Structure</option>
                    <option value="programs">Programs & Courses</option>
                    <option value="general">General Question</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Write your message here..."
                  required
                  rows={4}
                  className={`w-full p-3.5 bg-white border-2 rounded-xl text-slate-700 placeholder-slate-400 outline-none resize-none transition-all duration-200 ${
                    focusedField === "message"
                      ? "border-orange-400 shadow-md shadow-orange-100"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full p-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-orange-200 hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right Column - Map & Info */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Map Card */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-200/60 shadow-xl shadow-slate-200/30">
              {/* Map Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-orange-500 mx-auto mb-2" />
                    <p className="text-slate-600 font-medium">View on Google Maps</p>
                  </div>
                </div>
                {/* If you have Google Maps embed, replace above with:
                <iframe 
                  src="YOUR_GOOGLE_MAPS_EMBED_URL"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                /> 
                */}
              </div>

              <div className="p-5">
                <h4 className="font-bold text-slate-800 mb-1">Our Location</h4>
                <p className="text-slate-600 text-sm mb-3">
                  Bright Moon Public High School<br />
                  Jhand Road, Ameen Town, Street No. 3<br />
                  Mughalabad, Punjab
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm hover:gap-3 transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Social Media Card */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/60 shadow-xl shadow-slate-200/30">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                Follow Us
              </h4>

              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    className={`p-3 bg-slate-100 rounded-xl text-slate-600 ${social.color} hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              <p className="text-slate-500 text-sm mt-4">
                Stay updated with school news, events, and achievements!
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-6 text-white shadow-xl shadow-orange-200/50">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Schedule a Visit
              </h4>
              <p className="text-orange-100 text-sm mb-4">
                Want to see our campus? Book a tour with us!
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-orange-600 rounded-xl font-bold text-sm hover:bg-orange-50 hover:scale-105 transition-all duration-300"
              >
                Book a Tour
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Info Banner */}
        <motion.div
          variants={itemVariants}
          className="mt-12 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-3xl p-8 text-white overflow-hidden relative"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="inline-flex p-3 bg-white/10 rounded-xl mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <h5 className="font-bold mb-1">Call Us</h5>
              <p className="text-slate-300">+92 300 1234567</p>
            </div>

            <div>
              <div className="inline-flex p-3 bg-white/10 rounded-xl mb-3">
                <Mail className="w-6 h-6" />
              </div>
              <h5 className="font-bold mb-1">Email Us</h5>
              <p className="text-slate-300">info@brightmoon.edu.pk</p>
            </div>

            <div>
              <div className="inline-flex p-3 bg-white/10 rounded-xl mb-3">
                <Building className="w-6 h-6" />
              </div>
              <h5 className="font-bold mb-1">Visit Us</h5>
              <p className="text-slate-300">Mughalabad, Punjab</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Contact;