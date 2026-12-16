import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from 'react-native';
import { useState } from 'react';

// Define the LocationData type to include name, latitude, longitude, and country
type LocationData = {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
}

// Define the WeatherData type to include temperature, hourly temperatures, and hourly times
type WeatherData = {
  temperature: number;
  temperatureHourly: number[];
  timeHourly: string[];
}

export default function App() {
  const [city, setCity] = useState<string>('');
  const [location, setLocation] = useState<LocationData | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const searchCity = async () => {
    // Check if the city input is empty
    if (!city.trim()) {
      return;
    }

    // Open-Meteo Geocoding API
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`;
    
    // Fetch the location data from the Open-Meteo Geocoding API
    const response = await fetch(url);
    
    // Parse the response as JSON
    const data = await response.json();
    
    // Save the first location result to the state
    if (data.results && data.results.length > 0) {
      const firstSearchResult = data.results[0];
      setLocation({
        name: firstSearchResult.name,
        latitude: firstSearchResult.latitude,
        longitude: firstSearchResult.longitude,
        country: firstSearchResult.country
      });

      // Get weather data from Open-Meteo API
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${firstSearchResult.latitude}&longitude=${firstSearchResult.longitude}&hourly=temperature_2m&current=temperature_2m`;
      
      // Fetch weather data
      const weatherResponse = await fetch(weatherUrl);
      
      // Parse weather response
      const weatherData = await weatherResponse.json();
      
      // Save the current and hourly temperature and hourly time to the state
      setWeather({
        temperature: weatherData.current.temperature_2m,
        temperatureHourly: weatherData.hourly.temperature_2m,
        timeHourly: weatherData.hourly.time
      });
    }

  }

  return (
    <View style={styles.container}>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter city..."
          value={city}
          onChangeText={setCity}
        />

        <TouchableOpacity style={styles.button} onPress={searchCity}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {location && (
        <View style={styles.header}>
          <Text style={styles.city}>
            {location.name}, {location.country}
          </Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long'
            })}
          </Text>
        </View>
      )}

      {weather && (
        <>
          <View style={styles.currentWeather}>
            <Text style={styles.temperature}>
              {Math.round(weather.temperature)}°
            </Text>
            <Text style={styles.subtitle}>Current temperature</Text>
          </View>

          <View style={styles.forecast}>
            <Text style={styles.sectionTitle}>Hourly temperature</Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {weather.temperatureHourly.slice(0, 24).map((temp, index) => (
                <View style={styles.hourItem} key={weather.timeHourly[index]}>
                  <Text style={styles.hour}>
                    {weather.timeHourly[index].split('T')[1]}
                  </Text>
                  <Text style={styles.hourTemp}>{Math.round(temp)}°</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </>
      )}

      <StatusBar style="dark" />
    </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F6F1E9',
      paddingTop: 90,
      paddingHorizontal: 25,
    },
    header: {
      alignItems: 'center',
      marginBottom: 80,
    },
    searchRow: {
      flexDirection: 'row',
      marginBottom: 25,
    },
    input: {
      flex: 1,
      backgroundColor: '#F7F1E9',
      paddingHorizontal: 15,
      paddingVertical: 12,
      borderRadius: 12,
      fontSize: 14,
      height: 46,
    },
    button: {
      backgroundColor: '#D8C6AF',
      paddingHorizontal: 18,
      height: 46,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#554A3F',
    },
    city: {
      fontSize: 23,
      color: '#514638',
      fontWeight: '500',
    },
    date: {
      fontSize: 15,
      color: '#9B8B79',
      marginTop: 8,
    },
    currentWeather: {
      alignItems: 'center',
      marginBottom: 100,
    },
    temperature: {
      fontSize: 100,
      fontWeight: '300',
      color: '#514638',
    },
    subtitle: {
      fontSize: 17,
      color: '#9B8B79',
    },
    forecast: {
      borderTopWidth: 1,
      borderTopColor: '#E4D9CB',
      paddingTop: 25,
    },
    sectionTitle: {
      fontSize: 20,
      color: '#514638',
      marginBottom: 25,
    },
    hourItem: {
      alignItems: 'center',
      marginRight: 30,
    },
    hour: {
      fontSize: 14,
      color: '#9B8B79',
      marginBottom: 15,
    },
    hourTemp: {
      fontSize: 21,
      color: '#514638',
    },
  });
