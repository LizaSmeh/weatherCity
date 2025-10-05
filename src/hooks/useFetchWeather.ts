import { useState } from 'react';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

interface Weather {
  name: string;
  weather: {
    description: string;
    icon: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
  };
}

interface UseFetchWeatherReturn {
  weather: Weather | null;
  setWeather: React.Dispatch<React.SetStateAction<Weather | null>>;
  error: string;
  setError: React.Dispatch<React.SetStateAction<string>>;
  fetchWeather: (city: string) => Promise<void>;
} 

export const useFetchWeather = (): UseFetchWeatherReturn  => {
     const [weather, setWeather] = useState<Weather | null>(null);
     const [error, setError] = useState<string>('');

    const fetchWeather = async(city: string): Promise<void> =>{
        try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`);

        if(!res.ok) {
            throw new Error('Город не найден!')
        }

        const data: Weather = await res.json();
        setWeather(data);
        setError('');  
        console.log(data)     
        
    } catch(error) {
        const message =
        error instanceof Error ? error.message : "Ошибка загрузки данных";
      setWeather(null);
      setError(message);
    }
    }

    return {
        weather,setWeather, error, setError, fetchWeather
    }
    

}