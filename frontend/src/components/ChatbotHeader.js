import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaMoon, FaSun } from 'react-icons/fa';

const ChatbotHeader = ({ Darkmode, toDark }) => {
  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`w-full py-4 px-6 ${
        Darkmode 
          ? 'bg-gradient-to-r from-gray-800/50 to-gray-900/50' 
          : 'bg-gradient-to-r from-white/50 to-gray-100/50'
      } backdrop-blur-md border-b ${
        Darkmode ? 'border-gray-700' : 'border-gray-200'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={`p-2 rounded-full ${
              Darkmode ? 'bg-blue-500' : 'bg-blue-400'
            }`}
          >
            <FaRobot className="text-2xl text-white" />
          </motion.div>
          <div>
            <h1 className={`text-xl font-bold ${Darkmode ? 'text-white' : 'text-gray-800'}`}>
              GuidePro Assistant
            </h1>
            <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>
              Your AI Travel Companion
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toDark}
          className={`p-2 rounded-full ${
            Darkmode 
              ? 'bg-gray-700 hover:bg-gray-600' 
              : 'bg-gray-200 hover:bg-gray-300'
          } transition-colors duration-200`}
        >
          {Darkmode ? (
            <FaSun className="text-xl text-yellow-400" />
          ) : (
            <FaMoon className="text-xl text-gray-600" />
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ChatbotHeader;
