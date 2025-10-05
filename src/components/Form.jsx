import { useEffect, useState } from "react";
import { useFetchWeather } from "../hooks/useFetchWeather";
import { Input } from "./Input";
import { Box, Paper, Typography } from "@mui/material";

export const Form = () => {
  const [city, setCity] = useState("");

  const { weather, setWeather, error, setError, fetchWeather } =
    useFetchWeather(city);

  useEffect(() => {
    if (!city) {
      setWeather("");
      setError("");
      return;
    }
    const debounce = setTimeout(() => {
      fetchWeather(city);
    }, 700);

    return () => clearTimeout(debounce);
  }, [city]);

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
      }}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        mt: 5,
      }}
    >
      <Input city={city} setCity={setCity} />

      {error && (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      )}

      {weather && (
        <Paper
          elevation={4}
          sx={{
            p: 3,
            width: 300,
            textAlign: "center",
            mt: 2,
            backgroundColor: "rgba(255,255,255,0.9)",
          }}
        >
          <Typography variant="h5">{weather.name}</Typography>
          <Typography variant="body1" sx={{ textTransform: "capitalize" }}>
            {weather.weather[0].description}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {Math.round(weather.main.temp)}°C
          </Typography>
          <Typography variant="body2">
            Ощущается как {Math.round(weather.main.feels_like)}°C
          </Typography>
        </Paper>
      )}
    </Box>
  );
};
