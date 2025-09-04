import React, { useEffect, useState } from 'react';
import updated from '../images/updated.mp4';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaMapMarkedAlt, FaCloudSun, FaHotel } from 'react-icons/fa';

const Home = () => {
  const [loaded, setLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const headingText = "GuidePro".split("");
  const subHeadingText = "Your Personalized AI Travel Assistant".split(" ");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3a0ca3] via-[#72026c] to-[#b5179e]">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#417ece]/80 via-[#ca6fa5]/60 to-[#fbbed6]/80 opacity-80 z-0"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 left-1/3 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full max-w-6xl px-6 py-16">
          <div className="flex-1 flex flex-col gap-6 md:gap-10">
            <h1 className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-lg mb-2">
              {headingText.map((el, i) => (
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  key={i}
                  className="inline-block"
                >
                  {el}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="text-2xl md:text-3xl text-white font-semibold mb-8"
            >
              {subHeadingText.map((el, i) => (
                <span key={i}>{el} </span>
              ))}
            </motion.p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.08, boxShadow: '0 8px 32px 0 rgba(161,140,209,0.25)' }}
                className="bg-white/20 backdrop-blur-lg rounded-xl p-4 text-white hover:bg-white/30 transition-colors duration-300 shadow-lg border border-white/20"
              >
                <FaRobot className="text-3xl mb-2" />
                <p className="text-sm font-medium">AI Assistant</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.08, boxShadow: '0 8px 32px 0 rgba(161,140,209,0.25)' }}
                className="bg-white/20 backdrop-blur-lg rounded-xl p-4 text-white hover:bg-white/30 transition-colors duration-300 shadow-lg border border-white/20"
              >
                <FaMapMarkedAlt className="text-3xl mb-2" />
                <p className="text-sm font-medium">Tourist Spots</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                whileHover={{ scale: 1.08, boxShadow: '0 8px 32px 0 rgba(161,140,209,0.25)' }}
                className="bg-white/20 backdrop-blur-lg rounded-xl p-4 text-white hover:bg-white/30 transition-colors duration-300 shadow-lg border border-white/20"
              >
                <FaHotel className="text-3xl mb-2" />
                <p className="text-sm font-medium">Hotels</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                whileHover={{ scale: 1.08, boxShadow: '0 8px 32px 0 rgba(161,140,209,0.25)' }}
                className="bg-white/20 backdrop-blur-lg rounded-xl p-4 text-white hover:bg-white/30 transition-colors duration-300 shadow-lg border border-white/20"
              >
                <FaCloudSun className="text-3xl mb-2" />
                <p className="text-sm font-medium">Weather</p>
              </motion.div>
            </div>

            <Link to={'/chat'}>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#6d28d9] to-[#a18cd1] text-white font-bold py-4 px-8 rounded-full shadow-xl text-lg hover:shadow-2xl transition-all duration-300 transform hover:bg-opacity-90 border border-white/20"
              >
                Start Your Journey
              </motion.button>
            </Link>
          </div>

          <div className="flex-1 flex justify-center items-center mt-10 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 w-[320px] h-[320px] md:w-[400px] md:h-[400px] bg-white/10 backdrop-blur-sm"
            >
              <AnimatePresence>
                {!videoLoaded && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-sm"
                  >
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <motion.video
                initial={{ opacity: 0 }}
                animate={{ opacity: videoLoaded ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={() => setVideoLoaded(true)}
              >
                <source src={updated} type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>

              {/* Video Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#417ece]/20 via-transparent to-transparent pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <span className="animate-bounce text-white/80 text-3xl">↓</span>
          <span className="text-xs text-white/60 mt-1">Scroll to explore</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-6 bg-white/10 backdrop-blur-sm text-white text-center font-semibold text-lg tracking-wide">
        &copy; {new Date().getFullYear()} GuidePro. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
