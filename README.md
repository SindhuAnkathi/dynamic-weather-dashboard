# Dynamic Weather Dashboard

A real-time weather dashboard built with HTML, CSS, and JavaScript.
It fetches weather data securely using a Vercel serverless function.

## 🌐 Live Demo

[View Live Project](https://dynamicweatherdashboard-liart.vercel.app/)

## 🎯 Features

* Search weather by **city name** or **geolocation (latitude & longitude)**
* Real-time weather data and **5-day forecast**
* Dynamic background particles (rain, snow, stars, etc.)
* **Light/Dark mode toggle** based on time or user preference
* **Responsive design** for mobile and desktop

## 🛠 Tech Stack

* **Front-End:** HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript (ES6+)
* **Back-End:** Vercel Serverless Functions (Node.js)
* **API:** OpenWeatherMap API
* **Deployment:** Vercel & GitHub

## 📂 Folder Structure

```
dynamic-weather-dashboard/
│
├── index.html          # Main HTML file
├── style.css           # Styling & responsive layout
├── script.js           # Weather logic & DOM handling
├── particles.js        # Background particle effects
├── package.json        # Node.js dependencies
├── package-lock.json
├── .gitignore
├── weather_icon.png
└── api/
    └── weather.js      # Vercel serverless function
```

## ⚙️ Setup Instructions

1. **Clone the repository**:

   ```bash
   git clone https://github.com/SindhuAnkathi/dynamic-weather-dashboard.git
   cd dynamic-weather-dashboard
   ```

2. **Install Vercel CLI (for local development)**:

   ```bash
   npm install -g vercel
   ```

3. **Create a `.env` file** in the project root (for local development):

   ```bash
   API_KEY="YOUR_OPENWEATHERMAP_API_KEY"
   ```

4. **Run locally**:

   ```bash
   vercel dev
   ```

   Open your browser at `http://localhost:3000` to test.

5. **Deploy to Vercel**:

   * Push your code to GitHub (main branch):

     ```bash
     git add .
     git commit -m "Initial commit"
     git push origin main
     ```
   * In the Vercel dashboard:

     1. Click **New Project → Import Git Repository**
     2. Add environment variable:

        ```
        Name: API_KEY
        Value: YOUR_OPENWEATHERMAP_API_KEY
        ```
     3. Click **Deploy**

## ⚠️ Notes

* **Do not commit `.env` or other sensitive files** to GitHub.
* Any commit pushed to the `main` branch will automatically trigger a Vercel deployment.
* To make changes safely:

  ```bash
  git pull origin main --rebase
  git add .
  git commit -m "Update description"
  git push origin main
  ```

## 📄 License
This project is MIT licensed – free to use and modify.

