import { useCallback, useEffect, useRef, useState } from "react";
import type { WeatherData } from "../Types/WeatherData.types";
import axios from "axios";

const useAISummary = (weatherData: WeatherData | null) => {
  const [summary, setSummary] = useState("");
  const isFetching = useRef(false);
  const lastData = useRef<string | null>(null);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const OPENAI_API_KEY = import.meta.env.VITE_APP_OPENAI_API_KEY;

  const fetchAISummary = useCallback(async () => {
    if (!weatherData || isFetching.current) return;

    const currentData = JSON.stringify(weatherData);
    if (lastData.current === currentData) return;

    isFetching.current = true;
    lastData.current = currentData;

    const prompt = `Generate a friendly weather summary for this data: ${currentData}. Location: ${weatherData.name}. Include emojis and be conversational.`;

    try {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const aiContent = response.data.choices?.[0]?.message?.content;
      if (aiContent) {
        setSummary(aiContent.trim());
      }
    } catch (error: any) {
      if (error.response?.status === 429) {
        console.warn("Rate limited. Retrying in 5 seconds...");
        retryTimeoutRef.current = setTimeout(() => {
          fetchAISummary();
        }, 5000);
      } else {
        console.error("Error fetching AI summary:", error);
      }
    } finally {
      if (!retryTimeoutRef.current) {
        isFetching.current = false;
      }
    }
  }, [weatherData]);

  useEffect(() => {
    if (!weatherData) return;

    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      fetchAISummary();
    }, 1500); // slight debounce delay

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [weatherData,fetchAISummary]);

  useEffect(() => {
    return () => {
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    };
  }, []);

  return { summary };
};

export default useAISummary;
