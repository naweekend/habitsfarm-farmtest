import { useState } from "react";
import ConfettiExplosion from "react-confetti-explosion";

const plantTypes = [
  "apple",
  "banana",
  "strawberry",
  "blueberry",
  "coffee",
  "watermelon",
  "orange",
  "grape",
  "mango",
];

export default function App() {
  const [stages, setStages] = useState(() =>
    Array(plantTypes.length).fill(1)
  );

  const [confettiIndex, setConfettiIndex] = useState(null);

  // FIX: stable animation durations (only created once)
  const [durations] = useState(() =>
    Array.from({ length: plantTypes.length }, () => {
      return `${1.8 + Math.random()}s`;
    })
  );

  function handleClick(index) {
    setStages((prev) =>
      prev.map((stage, i) => (i === index ? (stage % 4) + 1 : stage))
    );

    setConfettiIndex(index);

    setTimeout(() => setConfettiIndex(null), 500);
  }

  return (
    <div
      style={{ imageRendering: "pixelated" }}
      className="flex justify-center items-center h-screen"
    >
      <div className="relative w-200 h-200">
        {/* Ground */}
        <img className="w-200 h-200" src="/ground.png" alt="ground" />

        {/* Plants */}
        <div className="absolute inset-0 grid grid-cols-3">
          {plantTypes.map((plant, index) => (
            <div
              key={index}
              onClick={() => handleClick(index)}
              className="relative flex items-center justify-center cursor-pointer hover:scale-105 transition-all ease-out"
            >
              {/* Confetti */}
              {confettiIndex === index && (
                <div className="absolute z-50">
                  <ConfettiExplosion
                    force={0.2}
                    duration={2000}
                    particleCount={100}
                    width={1000}
                  />
                </div>
              )}

              {/* Shadow */}
              <div
                className="absolute bottom-10 w-30 h-5 bg-black/25 rounded-full tree-shadow"
                style={{ animationDuration: durations[index] }}
              />

              {/* Plant */}
              <img
                src={`/${plant}-${stages[index]}.png`}
                className="w-45 tree relative z-10"
                style={{ animationDuration: durations[index] }}
                alt={plant}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}