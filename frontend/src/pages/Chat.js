import React, { useEffect, useState, useRef } from 'react';
import { IoSendOutline } from "react-icons/io5";
import { motion, AnimatePresence } from 'framer-motion';
import RestaurantList from '../components/RestaurantList';
import HotelList from '../components/HotelList';
import Weather from '../components/Weather';
import TouristPlaces from '../components/TouristPlaces';
import PlacesDetails from '../components/PlacesDetails';

const GUIDEPRO_AVATAR = 'https://api.dicebear.com/7.x/bottts/svg?seed=GuidePro';
const USER_AVATAR = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

const Chat = () => {
    const [Darkmode, setDark] = useState(true);
    const [inputMessage, setInputMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [restaurants, setRestaurants] = useState([]);
    const [hotels, setHotels] = useState([]);
    const [touristplaces, setTouristplaces] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const dummyMessages = [
            {
                id: 1,
                intent: "normal",
                sender: 'You',
                content: "Hi, I'm looking for travel recommendations!",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                avatar: USER_AVATAR
            },
            {
                id: 2,
                intent: "normal",
                sender: 'GuidePro',
                content: 'Hello! Where are you planning to travel to?',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                avatar: GUIDEPRO_AVATAR
            },
        ];
        setMessages(dummyMessages);
    }, []);

    const toDark = () => {
        setDark(!Darkmode);
    };

    const handleMessage = () => {
        if (inputMessage.trim() !== '') {
            const newMessage = {
                id: messages.length + 1,
                intent: "normal",
                sender: "You",
                content: inputMessage,
                avatar: USER_AVATAR,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            setMessages(prevMessages => [...prevMessages, newMessage]);
            setInputMessage('');
            setIsTyping(true);
            processMessage(inputMessage);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleMessage();
        }
    };

    const handleInputChange = (e) => {
        setInputMessage(e.target.value);
    };

    const processMessage = async (message) => {
        try {
            console.log('Sending message to backend:', message);
            const response = await fetch('http://localhost:8080/api/v1/process', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: message })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Received response from backend:', data);

            const newMessage = {
                id: messages.length + 1,
                intent: data.intent.toLowerCase(),
                sender: "GuidePro",
                content: data.message,
                weatherData: data.weather,
                avatar: GUIDEPRO_AVATAR,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            switch (data.intent.toLowerCase()) {
                case "restaurant":
                    if (data.restaurants) {
                        setRestaurants(data.restaurants);
                    }
                    break;
                case "hotel":
                    if (data.hotels) {
                        setHotels(data.hotels);
                    }
                    break;
                case "tourist_place":
                    if (data.places) {
                        setTouristplaces(data.places);
                    }
                    break;
            }

            setTimeout(() => {
                setIsTyping(false);
                setMessages(prevMessages => [...prevMessages, newMessage]);
            }, 1000);
        } catch (error) {
            console.error('Error processing message:', error);
            const errorMessage = {
                id: messages.length + 1,
                intent: "normal",
                sender: "GuidePro",
                content: `Error: ${error.message}. Please make sure the backend server is running on http://localhost:8080`,
                avatar: GUIDEPRO_AVATAR,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setIsTyping(false);
            setMessages(prevMessages => [...prevMessages, errorMessage]);
        }
    };

    const renderContentByIntent = (message) => {
        switch (message.intent) {
            case 'restaurant':
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                        <RestaurantList restaurants={restaurants} Darkmode={Darkmode} />
                    </div>
                );
            case 'hotel':
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                        <HotelList hotels={hotels} Darkmode={Darkmode} />
                    </div>
                );
            case 'weather':
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                        <Weather weatherData={message.weatherData} Darkmode={Darkmode} />
                    </div>
                );
            case 'tourist_place':
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                        <TouristPlaces places={touristplaces} Darkmode={Darkmode} />
                    </div>
                );
            case 'place_detail':
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                        <PlacesDetails details={message.content} Darkmode={Darkmode} />
                    </div>
                );
            default:
                return (
                    <div className="space-y-2">
                        <p className="text-sm text-white/80">{message.content}</p>
                    </div>
                );
        }
    };

    return (
        <div className={`flex flex-col h-[calc(100vh-4rem)] ${Darkmode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-100 to-white'} text-white`}>
            <div className='flex-1 overflow-y-auto p-4 space-y-4'>
                <AnimatePresence>
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${message.sender === 'You' ? 'justify-end' : 'justify-start'} mb-4`}
                        >
                            <div className={`flex ${message.sender === 'You' ? 'flex-row-reverse' : 'flex-row'} items-end max-w-3xl`}>
                                <motion.img 
                                    whileHover={{ scale: 1.1 }}
                                    src={message.avatar} 
                                    alt="avatar" 
                                    className='w-10 h-10 rounded-full mx-2 shadow-lg border-2 border-white/20'
                                />
                                <div 
                                    className={`rounded-2xl p-4 shadow-lg ${
                                        message.sender === 'You' 
                                            ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                                            : Darkmode 
                                                ? 'bg-gradient-to-r from-gray-700/90 to-gray-800/90' 
                                                : 'bg-gradient-to-r from-gray-200/90 to-gray-300/90 text-gray-800'
                                    } backdrop-blur-sm`}
                                >
                                    <div className="flex items-center space-x-2 mb-2">
                                        <p className="text-sm font-medium">{message.sender}</p>
                                        <span className={`text-xs ${Darkmode ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {message.timestamp}
                                        </span>
                                    </div>
                                    <div className="text-base">
                                        {renderContentByIntent(message)}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                
                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center space-x-2 ml-4"
                    >
                        <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className={`p-4 ${Darkmode ? 'bg-gray-800/50' : 'bg-gray-100/50'} backdrop-blur-sm border-t border-white/10`}>
                <div className="max-w-4xl mx-auto flex items-center gap-4">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        className={`flex-1 p-3 rounded-full ${
                            Darkmode 
                                ? 'bg-gray-700/50 text-white placeholder-gray-400' 
                                : 'bg-white text-gray-800 placeholder-gray-500'
                        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleMessage}
                        className={`p-3 rounded-full ${
                            Darkmode 
                                ? 'bg-blue-500 hover:bg-blue-600' 
                                : 'bg-blue-500 hover:bg-blue-600'
                        } text-white shadow-lg`}
                    >
                        <IoSendOutline className="text-xl" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default Chat;
