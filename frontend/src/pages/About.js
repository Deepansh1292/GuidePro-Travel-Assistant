import React from 'react';
import { motion } from 'framer-motion';
import { FaGlobeAsia, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkedAlt, FaRobot, FaCloudSun, FaQuoteLeft } from 'react-icons/fa';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const testimonials = [
    {
      quote: "GuidePro transformed how I plan my trips. The AI recommendations are spot-on!",
      author: "Sarah Johnson",
      role: "Travel Blogger"
    },
    {
      quote: "The weather updates and local tips have been invaluable for my business trips.",
      author: "Michael Chen",
      role: "Business Traveler"
    },
    {
      quote: "Finally, a travel app that understands what I'm looking for!",
      author: "Emma Rodriguez",
      role: "Adventure Enthusiast"
    }
  ];

  const team = [
    {
      name: "Alex Thompson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
    },
    {
      name: "Priya Sharma",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "David Kim",
      role: "AI Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3a0ca3] via-[#72026c] to-[#b5179e]">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <FaGlobeAsia className="text-8xl text-white mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              About GuidePro
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">
              Your Smart Travel Companion
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="bg-white/5 backdrop-blur-md py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4"
        >
          {/* Story & Mission Side by Side */}
          <div className="flex flex-col lg:flex-row gap-10 mb-12">
            <motion.div variants={itemVariants} className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-8 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-white mb-4 text-left">Our Story</h2>
              <p className="text-lg text-white/90 mb-4 text-left">
                GuidePro is your smart travel companion, designed to make your journeys seamless and memorable. Our AI-powered assistant helps you discover top restaurants, hotels, and tourist attractions, all tailored to your preferences and location.
              </p>
              <p className="text-lg text-white/90 text-left">
                Whether you're planning a weekend getaway or a grand adventure, GuidePro brings you personalized recommendations, real-time weather updates, and a friendly chat interface to answer all your travel queries.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-8 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-white mb-4 text-left">Our Mission</h2>
              <p className="text-lg text-white/90 text-left">
                To empower travelers with smart, instant, and reliable information, making every journey more enjoyable and stress-free. We believe that technology should enhance your travel experience, not complicate it.
              </p>
              <div className="flex justify-center mt-6">
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=300&fit=crop" alt="Travel" className="rounded-2xl shadow-lg border-4 border-white/30 w-72 h-48 object-cover" />
              </div>
            </motion.div>
          </div>

          {/* Features Section - Horizontal */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-8 mb-12 justify-center items-stretch">
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center flex flex-col justify-center items-center">
              <FaMapMarkedAlt className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Smart Travel</h3>
              <p className="text-white/90">Intelligent recommendations for your perfect journey</p>
            </div>
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center flex flex-col justify-center items-center">
              <FaRobot className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">AI-Powered</h3>
              <p className="text-white/90">Advanced technology for personalized assistance</p>
            </div>
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center flex flex-col justify-center items-center">
              <FaCloudSun className="text-4xl text-white mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Real-Time Updates</h3>
              <p className="text-white/90">Stay informed with live weather and travel data</p>
            </div>
          </motion.div>

          {/* Testimonials Section - Horizontal */}
          <motion.div variants={itemVariants} className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">What Our Users Say</h2>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex-1 bg-white/20 backdrop-blur-lg rounded-xl p-6 flex flex-col items-center shadow-lg border border-white/20"
                >
                  <FaQuoteLeft className="text-2xl text-white/50 mb-4" />
                  <img src={`https://randomuser.me/api/portraits/lego/${index + 1}.jpg`} alt={testimonial.author} className="w-16 h-16 rounded-full border-2 border-white/40 mb-3 shadow" />
                  <p className="text-white/90 mb-4 italic text-center">"{testimonial.quote}"</p>
                  <div className="text-center">
                    <p className="text-white font-semibold">{testimonial.author}</p>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants} className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mt-16">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Connect With Us</h2>
            <div className="flex justify-center gap-8">
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                href="mailto:info@guidepro.com"
                className="text-3xl text-white hover:text-[#a18cd1] transition-colors relative group"
                aria-label="Email"
              >
                <FaEnvelope />
                <span className="absolute left-1/2 -bottom-7 -translate-x-1/2 bg-[#6d28d9] text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">Email</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-3xl text-white hover:text-[#a18cd1] transition-colors relative group"
                aria-label="GitHub"
              >
                <FaGithub />
                <span className="absolute left-1/2 -bottom-7 -translate-x-1/2 bg-[#6d28d9] text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">GitHub</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-3xl text-white hover:text-[#a18cd1] transition-colors relative group"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
                <span className="absolute left-1/2 -bottom-7 -translate-x-1/2 bg-[#6d28d9] text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About; 