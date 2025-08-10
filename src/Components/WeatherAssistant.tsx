import { useCallback, useEffect, useRef, useState } from "react";
import useWeather from "../Context/useWeather";
import useAISummary from "../Context/useAISummary";
import { useLifestyleSuggestions } from "../Context/useLifestyleSug";
import { speakText } from "./voiceAssistant";

const WeatherAssistant = () => {
  const [city, setCity] = useState("");
  const [triggerCity, setTriggerCity] = useState("");
  const [indoors, setIndoors] = useState(true);

  const { weatherData, loading, error } = useWeather(triggerCity);
  const { summary } = useAISummary(weatherData);
  const lifestyle = useLifestyleSuggestions(weatherData, indoors);

  const lastSpokenSummaryRef = useRef("");
  const lastSpokenLifestyleRef = useRef("");

  // 🗣 Speak AI Summary only if changed
  useEffect(() => {
    if (summary && summary !== lastSpokenSummaryRef.current) {
      lastSpokenSummaryRef.current = summary;
      speakText(summary);
    }
  }, [summary]);

  // 🗣 Speak lifestyle suggestions only if changed
  useEffect(() => {
    if (!lifestyle) return;
    const tip = `Since you're ${
      indoors ? "staying indoors" : "heading out"
    }, here's a tip: Eat ${lifestyle.food}, listen to ${lifestyle.music}, and wear ${lifestyle.dress}.`;

    if (tip !== lastSpokenLifestyleRef.current) {
      lastSpokenLifestyleRef.current = tip;
      speakText(tip);
    }
  }, [lifestyle, indoors]);

  useEffect(() => {
  lastSpokenLifestyleRef.current = "";
}, [indoors]);

  // 📤 Form submit handler
  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const trimmed = city.trim();

      if (!trimmed) {
        // reset all data if empty input
        setTriggerCity("");
        lastSpokenSummaryRef.current = "";
        lastSpokenLifestyleRef.current = "";
        return;
      }

      setTriggerCity(trimmed);
    },
    [city]
  );

  return (
    <div className="min-h-screen bg-blue-100 p-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">🌤️ AI Weather Reporter</h1>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mb-4 w-full max-w-md flex gap-2">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-grow p-2 rounded border"
          placeholder="Enter city name"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Get Weather
        </button>
        <label className="flex items-center gap-2 ml-2 text-sm">
          <input
            type="checkbox"
            checked={indoors}
            onChange={() => setIndoors((prev) => !prev)}
          />
          Indoors?
        </label>
      </form>

      {/* Loading & Errors */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Weather Info */}
      {weatherData && (
        <div className="bg-white p-4 rounded shadow w-full max-w-md space-y-1">
          <p><strong>City:</strong> {weatherData.name}</p>
          <p><strong>Temperature:</strong> {weatherData.main.temp} °C</p>
          <p><strong>Condition:</strong> {weatherData.weather[0].description}</p>
        </div>
      )}

      {/* AI Summary */}
      {summary && (
        <div className="mt-4 bg-green-100 p-4 rounded shadow w-full max-w-md">
          <p className="italic">🗣️ {summary}</p>
        </div>
      )}

      {/* Lifestyle Tips */}
      {lifestyle && (
        <div className="mt-4 bg-yellow-100 p-4 rounded shadow w-full max-w-md">
          <p>🍽️ <strong>Food:</strong> {lifestyle.food}</p>
          <p>🎧 <strong>Music:</strong> {lifestyle.music}</p>
          <p>👕 <strong>Dress:</strong> {lifestyle.dress}</p>
        </div>
      )}
    </div>
  );
};


export default WeatherAssistant;
