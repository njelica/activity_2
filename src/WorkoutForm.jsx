function WorkoutForm({
  exercise,
  duration,
  calories,
  setExercise,
  setDuration,
  setCalories,
  clearLog
}) {
  return (
    <div>
      <h3>Workout Details</h3>

      <label>Exercise Name</label>
      <input
        type="text"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
        placeholder="e.g. Running"
      />

      <br /><br />

      <label>Duration (Minutes)</label>
      <input
        type="number"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        placeholder="Enter duration"
      />

      <br /><br />

      <label>Calories Per Minute</label>
      <input
        type="number"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        placeholder="Enter calories"
      />

      <br /><br />

      <button onClick={clearLog}>Clear Log</button>
    </div>
  );
}

export default WorkoutForm;