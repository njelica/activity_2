function BurnSummary({ exercise, duration, calories }) {
  const totalBurn =
   exercise && duration && calories ? duration * calories : 0;

  return (
    <div>
      <h3>Workout Summary</h3>

      <br /> <strong>Exercise:</strong> {exercise || ""} <br />

       <strong>Duration:</strong> {duration || ""} <br />

       
      <h4>Total Burn:</h4>
      <p>{totalBurn.toFixed(2)} cal</p>
    </div>
  );
}

export default BurnSummary;
