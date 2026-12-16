# Weather App

## Description

<p>
   <img src="images/weather-app.png" width="250">
   <br>
   <em>The first simple version</em>
</p>

This is a simple React Native Weather application. The application uses the phone's current location to retrieve and display weather information.

Users can also search for a city manually to view its current temperature and hourly temperature forecast. The application displays the city name, country, current date, current temperature and hourly temperatures for the next 24 hours.

The application uses Expo Location to access the phone's location and [Open-Meteo APIs](https://open-meteo.com/) to retrieve location and weather data.

## Features

- Automatically detect the user's current location
- Request location permission from the user
- Display the current city and country
- Display the current date
- Show the current temperature
- Display hourly temperature forecasts for the next 24 hours
- Search for weather information by city name
- Show a loading indicator while retrieving data
- Display temperatures rounded to the nearest whole number

## Technologies used

- React Native
- Expo
- TypeScript
- Expo Location (`expo-location`)
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
- React Hooks (`useState`, `useEffect`, `useRef`)

## Running the application

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Install Expo Location:

   ```bash
   npx expo install expo-location
   ```

5. Start the application:

   ```bash
   npx expo start
   ```

6. Scan the QR code with Expo Go to open the application on your phone.
7. Grant location permission when requested.
8. The application automatically retrieves weather information for your current location. You can also search for another city using the search field.
