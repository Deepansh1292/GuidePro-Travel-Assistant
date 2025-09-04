import React, { useEffect } from 'react';
import './LandingPage.css';

const FeatureCard = ({ title, description, icon }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-description">{description}</p>
  </div>
);

const LandingPage = () => {
  useEffect(() => {
    // Add particle animation
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      document.querySelector('.particle-container').appendChild(particle);
      
      // Random position
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      
      // Remove particle after animation
      setTimeout(() => {
        particle.remove();
      }, 3000);
    };

    // Create particles periodically
    const interval = setInterval(createParticle, 200);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      title: "AI Assistant",
      description: "Get smart suggestions",
      icon: "🤖"
    },
    {
      title: "Tourist Spots",
      description: "Explore hidden gems",
      icon: "📍"
    },
    {
      title: "Hotels",
      description: "Find perfect stays",
      icon: "🏨"
    },
    {
      title: "Weather",
      description: "Real-time forecasts",
      icon: "🌦️"
    },
    {
      title: "Safety Tips",
      description: "Travel with confidence",
      icon: "🛡️"
    }
  ];

  return (
    <div className="landing-page">
      <div className="particle-container"></div>
      <div className="background-overlay"></div>
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            GuidePro – Navigate the World Intelligently
          </h1>
          <p className="hero-subtitle">
            Your personal travel strategist, powered by smart insights and seamless planning.
          </p>
          <button className="cta-button">
            Start Exploring
            <span className="button-glow"></span>
          </button>
        </div>
        <div className="hero-animation">
          <img 
            src="/holographic-map.png" 
            alt="Holographic Travel Map" 
            className="holographic-map"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage; 