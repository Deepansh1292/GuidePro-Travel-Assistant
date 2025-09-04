# GuidePro – Your AI-Powered Travel Companion


## Overview
GuidePro is an AI-powered travel assistant that helps you plan your journeys with smart recommendations for restaurants, hotels, tourist attractions, and real-time weather updates. It features a conversational chatbot interface, personalized suggestions, and a beautiful, modern UI.

---

## Features
- **AI Chatbot:** Ask anything about your trip and get instant, friendly answers.
- **Restaurant Finder:** Discover the best local restaurants with real-time reviews.
- **Hotel Recommendations:** Find the perfect accommodation tailored to your needs.
- **Tourist Attractions:** Explore must-visit places and hidden gems.
- **Weather Updates:** Stay informed with live weather forecasts.
- **Modern UI:** Responsive, visually appealing design with dark mode support.

![Features](frontend/UI%20Images/GuidePro%20Features%20-%20AI%20Assistant,%20Tourist%20Spots,%20Hotels,%20Weather.png)

---

## Architecture
- **Frontend:** React (with framer-motion, react-router, Tailwind CSS, etc.)
- **Backend:**
  - **Java Spring Boot** (NLP, intent/entity extraction, weather/hotel/tourist APIs)
  - **Node.js/Express** (Restaurant API using SerpApi)
- **Communication:** RESTful APIs (JSON)

![Chat Example](frontend/UI%20Images/GuidePro%20Chat%20-%20User%20Seeking%20Travel%20Advice.png)

---

## Screenshots

![Landing Page](frontend/UI%20Images/GuidePro%20Landing%20Page%20with%20Hero%20Banner%20and%20Navigation.png)
![Hotel Recommendations](frontend/UI%20Images/GuidePro%20Chat%20-%20Hotel%20Recommendations%20in%20Delhi.png)
![Weather Info](frontend/UI%20Images/GuidePro%20Chat%20-%20Weather%20Information%20Display.png)
![About/Mission](frontend/UI%20Images/About%20GuidePro%20-%20Story%20and%20Mission%20Highlights.png)

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- Java 21+
- Maven

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd frontend
```

### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3. Start the Frontend
```bash
npm start
```
The app runs at [http://localhost:3000](http://localhost:3000)

### 4. Start the Node.js Backend (Restaurant API)
```bash
cd ../backend
npm install
npm start
```
Runs at [http://localhost:8080](http://localhost:8080)

### 5. Start the Java Spring Boot Backend (NLP, Weather, Hotels, Tourist Places)
```bash
cd NLP
mvn spring-boot:run
```
Runs at [http://localhost:8080](http://localhost:8080)

> **Note:**
> - Configure your API keys in `backend/NLP/src/main/resources/application.properties` and environment variables as needed.
> - For SerpApi, set `SERP_API_KEY` in a `.env` file in `backend/`.

---

## API Endpoints

### Node.js Backend (Express)
- `GET /api/restaurants?city=CityName` – Get top restaurants for a city
- `POST /api/v1/process` – Chatbot endpoint (restaurant intent)

### Java Spring Boot Backend
- `POST /api/v1/process` – NLP, intent/entity extraction, weather, hotels, tourist places
- `GET /api/hotels?city=CityName` – Get hotels
- `GET /api/weather?city=CityName` – Get weather
- `GET /api/tourist-places?city=CityName` – Get tourist places

---

## Tech Stack
- **Frontend:** React, Tailwind CSS, Framer Motion, React Router, React Icons
- **Backend:** Java Spring Boot, Node.js, Express, SerpApi, Stanford CoreNLP
- **Other:** Docker Compose (optional), Maven, REST APIs

---

## Contributing
Contributions are welcome! Please open issues or submit pull requests for improvements, bug fixes, or new features.

---

## Contact
For questions, suggestions, or support:
- Email: [info@guidepro.com](mailto:info@guidepro.com)
- GitHub: [Your GitHub Profile](https://github.com/)

---

## License
This project is licensed under the MIT License.
