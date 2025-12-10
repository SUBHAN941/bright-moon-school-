import React from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

function SocialMedia() {
  const socialRef = React.useRef(null);
  const socialInView = useInView(socialRef, { once: true });

  const socials = [
    {
      name: "TikTok",
      handle: "@yourschool",
      followers: "15.2K",
      url: "YOUR_TIKTOK_URL_HERE",
      gradient: "from-slate-900 via-slate-800 to-pink-600",
      bgGlow: "bg-gradient-to-br from-slate-900/20 to-pink-500/20",
      iconBg: "bg-gradient-to-br from-slate-900 to-pink-600",
      description: "Trending moments & fun content",
      icon: (
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      ),
    },
    {
      name: "Facebook",
      handle: "@yourschool",
      followers: "28.5K",
      url: "https://www.facebook.com/share/17QgGBvBaR/",
      gradient: "from-blue-600 via-blue-500 to-indigo-600",
      bgGlow: "bg-gradient-to-br from-blue-500/20 to-indigo-500/20",
      iconBg: "bg-gradient-to-br from-blue-600 to-indigo-600",
      description: "News, events & community updates",
      icon: (
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      ),
    },
    {
      name: "YouTube",
      handle: "@yourschool",
      followers: "12.8K",
      url: "YOUR_YOUTUBE_URL_HERE",
      gradient: "from-red-600 via-red-500 to-orange-500",
      bgGlow: "bg-gradient-to-br from-red-500/20 to-orange-500/20",
      iconBg: "bg-gradient-to-br from-red-600 to-orange-500",
      description: "Videos, tutorials & highlights",
      icon: (
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      ),
    },
  ];

  return (
    <div
      ref={socialRef}
      className="py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute w-[600px] h-[600px] bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full blur-3xl -top-40 -left-40 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-br from-pink-100/50 to-orange-100/50 rounded-full blur-3xl -bottom-40 -right-40 animate-pulse delay-1000"></div>
        <div className="absolute w-[300px] h-[300px] bg-gradient-to-br from-cyan-100/40 to-blue-100/40 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        
        {/* Floating Icons */}
        <div className="absolute top-20 left-[10%] opacity-10 animate-bounce delay-300">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </div>
        <div className="absolute top-40 right-[15%] opacity-10 animate-bounce delay-500">
          <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor" className="text-red-500">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </div>
        <div className="absolute bottom-32 left-[20%] opacity-10 animate-bounce delay-700">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" className="text-slate-800">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            socialInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100/50 mb-8 shadow-sm">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Stay Connected
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Follow Us On
            <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Social Media
            </span>
          </h2>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-1.5 bg-gradient-to-r from-transparent via-blue-500 to-blue-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <div className="w-16 h-1.5 bg-gradient-to-r from-pink-600 via-pink-500 to-transparent rounded-full"></div>
          </div>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Join our vibrant online community and never miss an update. 
            <span className="text-slate-800 font-semibold"> Follow us</span> for the latest news, events, and highlights!
          </p>
        </div>

        {/* Social Cards Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-300 ${
            socialInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Card Glow Effect */}
              <div
                className={`absolute -inset-1 ${social.bgGlow} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              {/* Main Card */}
              <div className="relative bg-white rounded-3xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-slate-300/30 group-hover:-translate-y-2 group-hover:border-slate-200">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-10 -translate-y-10"></div>

                {/* Icon Container */}
                <div className="relative mb-8">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${social.gradient} flex items-center justify-center shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-xl`}
                  >
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="white"
                      className="transition-transform duration-300 group-hover:scale-110"
                    >
                      {social.icon}
                    </svg>
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-1">
                    Live
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 group-hover:bg-clip-text transition-all duration-300">
                    {social.name}
                  </h3>
                  <p className="text-slate-500 text-sm font-medium mb-4">
                    {social.handle}
                  </p>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {social.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span className="text-slate-900 font-bold text-lg">
                        {social.followers}
                      </span>
                      <span className="text-slate-500 text-sm">followers</span>
                    </div>
                  </div>
                </div>

                {/* Follow Button */}
                <div className="mt-6">
                  <div
                    className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${social.gradient} text-white font-semibold text-center shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 flex items-center justify-center gap-2`}
                  >
                    <span>Follow Now</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div
          className={`mt-20 transition-all duration-1000 delay-700 ${
            socialInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-10 overflow-hidden shadow-2xl">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.05)_75%)] bg-[length:20px_20px]"></div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"></div>

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Stay in the Loop! 🎉
                </h3>
                <p className="text-slate-300 text-lg max-w-xl">
                  Join our growing community and be the first to know about school events, achievements, and exciting news.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm border-2 border-slate-800">
                      A
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm border-2 border-slate-800">
                      B
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold text-sm border-2 border-slate-800">
                      C
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center text-white font-bold text-xs border-2 border-slate-800">
                      +99
                    </div>
                  </div>
                  <div className="text-white">
                    <div className="font-bold text-lg">56K+</div>
                    <div className="text-slate-400 text-xs">Total Followers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div
          className={`mt-16 flex flex-wrap justify-center gap-8 transition-all duration-1000 delay-900 ${
            socialInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {[
            { icon: "🔒", text: "Verified Accounts" },
            { icon: "📱", text: "Daily Updates" },
            { icon: "🌟", text: "Exclusive Content" },
            { icon: "💬", text: "Active Community" },
          ].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100"
            >
              <span className="text-xl">{badge.icon}</span>
              <span className="text-slate-600 font-medium text-sm">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SocialMedia;