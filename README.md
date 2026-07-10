# 🌦️ Cloud Native Weather App

A responsive weather application that provides real-time weather information using the OpenWeather API. The application is containerized using Docker and deployed as a cloud-native application using AWS S3 for static asset storage.

---

##  Project Overview

The Cloud Native Weather App allows users to search for any city and view current weather conditions such as:

- Temperature
- Weather condition
- Humidity
- Wind speed
- Weather icons

The project demonstrates the use of frontend technologies, API integration, Docker containerization, and cloud services.

---

##  Features

- 🌍 Search weather by city name
- 🌡️ Displays real-time temperature
- ☁️ Shows weather conditions
- 💧 Displays humidity information
- 🌬️ Shows wind speed
- 📱 Responsive user interface
- 🐳 Dockerized application
- ☁️ Cloud-based deployment

---

##  Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### API
- OpenWeather API

### Cloud & DevOps
- Docker
- Docker Hub
- AWS S3

### Version Control
- Git
- GitHub

---

## 📂 Project Structure

```
Weather-App/
│
├── index.html        # Main HTML file
├── style.css         # Styling
├── script.js         # Application logic
├── config.js         # API configuration
├── Dockerfile        # Docker configuration
├── README.md         # Project documentation
└── screenshots/      # Application screenshots
```

---

## 🐳 Docker Setup

### Build Docker Image

```bash
docker build -t weather-app .
```

### Run Docker Container

```bash
docker run -p 8080:80 weather-app
```

The application will be available at:

```
http://localhost:8080
```

---

## ☁️ AWS S3 Integration

AWS S3 was used for storing and managing static assets such as weather icons.

Benefits:
- Scalable storage
- High availability
- Easy access to static resources

---

## 🔑 Environment Configuration

The API key is stored separately in:

```
config.js
```

This keeps sensitive information separate from the main application files.

---

## 📸 Screenshots

### Home Page

![Home Page](screenshots/home-page.png)

### Weather Result

![Weather Result](screenshots/weather-result.png)

 
---

##  Learning Outcomes

Through this project, I learned:

- How to integrate third-party APIs
- Docker image creation and container execution
- Cloud storage using AWS S3
- Managing projects using Git and GitHub
- Basics of cloud-native application development

---

## Author

Yashika Sharma