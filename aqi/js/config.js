export const API_KEY = "3a30090267ec8ca1612c19af43189d68";

export const FETCH_TIMEOUT_MS = 5000;

export const AQI_LEVELS = [
  {
    key: "good",
    min: 0,
    max: 50,
    label: "Good Air Quality",
    colorVar: "--aqi-good",
    bgVar: "--aqi-good-light",
  },
  {
    key: "moderate",
    min: 51,
    max: 100,
    label: "Moderate",
    colorVar: "--aqi-moderate",
    bgVar: "--aqi-moderate-light",
  },
  {
    key: "unhealthy_sensitive",
    min: 101,
    max: 150,
    label: "Unhealthy for Sensitive Groups",
    colorVar: "--aqi-unhealthy-sensitive",
    bgVar: "--aqi-unhealthy-sensitive-light",
  },
  {
    key: "unhealthy",
    min: 151,
    max: 200,
    label: "Unhealthy",
    colorVar: "--aqi-unhealthy",
    bgVar: "--aqi-unhealthy-light",
  },
  {
    key: "very_unhealthy",
    min: 201,
    max: 300,
    label: "Very Unhealthy",
    colorVar: "--aqi-very-unhealthy",
    bgVar: "--aqi-very-unhealthy-light",
  },
  {
    key: "hazardous",
    min: 301,
    max: 500,
    label: "Hazardous",
    colorVar: "--aqi-hazardous",
    bgVar: "--aqi-hazardous-light",
  },
];
