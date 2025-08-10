import { useEffect, useState } from "react";
import type { LifestyleInput, LifestyleOutput } from "../Types/lifeStyle.types";

export const useLifestyleSuggestions = (
  weatherData: LifestyleInput["weatherData"],
  indoors: LifestyleInput["indoors"]
): LifestyleOutput | null => {
  const [lifestyle, setLifestyle] = useState<LifestyleOutput | null>(null);

  useEffect(() => {
    setLifestyle(null);
  }, [indoors]);
  
  useEffect(() => {
    if (!weatherData) return;

    // Example static suggestions based on temperature and indoors/outdoors
    let food = "";
    let music = "";
    let dress = "";

    if (weatherData.main.temp < 10) {
      food = indoors
        ? "Hot cocoa  and a cozy blanket"
        : "Warm soup  to keep you toasty";
      music = indoors
        ? "Soft jazz  for a cozy vibe"
        : "Upbeat acoustic  to keep spirits high";
      dress = indoors
        ? "Sweater  and warm socks "
        : "Heavy coat , gloves , and scarf ";
    } else if (weatherData.main.temp < 25) {
      food = indoors
        ? "Fresh pasta  for a balanced day"
        : "Sandwich  for a light snack";
      music = indoors
        ? "Indie vibes  for a relaxed mood"
        : "Energetic pop  for outdoor fun";
      dress = indoors
        ? "Casual shirt  and jeans "
        : "Light jacket  and comfy shoes ";
    } else {
      food = indoors
        ? "Fruit smoothie  to stay fresh"
        : "Ice cream to beat the heat";
      music = indoors
        ? "Chill lo-fi  to keep it mellow"
        : "Summer hits  for a lively day";
      dress = indoors
        ? "Loose tee  and shorts "
        : "Cap , sunglasses , and breathable clothes ";
    }

    setLifestyle({ food, music, dress });
  }, [weatherData, indoors]);

  return lifestyle;
};
