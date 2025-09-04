import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaRobot, FaStar, FaUsers, FaGlobeAsia, FaRegLightbulb, FaChartLine, FaMapMarkerAlt, FaUtensils, FaHotel, FaCloudSun } from 'react-icons/fa';

const Feature = () => {
  const [activeDemo, setActiveDemo] = useState('restaurants');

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

  const features = [
    {
      icon: <FaRobot className="text-5xl text-white mb-4" />,
      title: "AI Assistant",
      description: "Ask anything about your trip and get instant, friendly answers from our AI-powered chatbot. No more endless searching!"
    },
    {
      icon: <FaMapMarkedAlt className="text-5xl text-white mb-4" />,
      title: "Tourist Spots",
      description: "Discover must-visit places and hidden gems in your destination, tailored to your interests."
    },
    {
      icon: <FaHotel className="text-5xl text-white mb-4" />,
      title: "Hotels",
      description: "Find the perfect accommodation with our smart hotel recommendations."
    },
    {
      icon: <FaCloudSun className="text-5xl text-white mb-4" />,
      title: "Weather",
      description: "Stay informed with live weather updates for your travel plans."
    }
  ];

  const stats = [
    { icon: <FaUsers className="text-4xl text-white" />, value: "1M+", label: "Happy Users" },
    { icon: <FaGlobeAsia className="text-4xl text-white" />, value: "150+", label: "Countries Covered" },
    { icon: <FaStar className="text-4xl text-white" />, value: "4.9", label: "User Rating" },
    { icon: <FaChartLine className="text-4xl text-white" />, value: "95%", label: "Accuracy Rate" }
  ];

  const demoFeatures = {
    restaurants: {
      icon: <FaUtensils className="text-5xl text-white mb-4" />,
      title: "Restaurant Finder",
      description: "Discover the best local restaurants with real-time reviews and recommendations.",
      demo: "Try searching for 'Italian restaurants near me' or 'best sushi in Tokyo'"
    },
    hotels: {
      icon: <FaHotel className="text-5xl text-white mb-4" />,
      title: "Hotel Booking",
      description: "Find the perfect accommodation with our smart hotel recommendations.",
      demo: "Try searching for 'luxury hotels in Paris' or 'budget stays in Bangkok'"
    },
    attractions: {
      icon: <FaMapMarkerAlt className="text-5xl text-white mb-4" />,
      title: "Tourist Attractions",
      description: "Explore must-visit places and hidden gems in your destination.",
      demo: "Try searching for 'top attractions in New York' or 'hidden gems in Rome'"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3a0ca3] via-[#72026c] to-[#b5179e]">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Features
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">
              Discover what makes GuidePro your perfect travel companion
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="bg-white/10 backdrop-blur-md py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto px-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.04 }}
                className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center"
              >
                {feature.icon}
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/90">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Remove stats, demo, and extra CTA for a more focused, elegant features page */}
    </div>
  );
};

export default Feature; 