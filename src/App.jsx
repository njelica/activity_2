import { useState } from "react";
import WorkoutForm from "./WorkoutForm";
import BurnSummary from "./BurnSummary";
import "./App.css";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCalories("");
  };

  return (
    <div>
      <h2>Workout Tracker</h2>

      <WorkoutForm
        exercise={exercise}
        duration={duration}
        calories={calories}
        setExercise={setExercise}
        setDuration={setDuration}
        setCalories={setCalories}
        clearLog={clearLog}
      />

      <BurnSummary
        exercise={exercise}
        duration={duration}
        calories={calories}
      />
    </div>
  );
}

export default App;
