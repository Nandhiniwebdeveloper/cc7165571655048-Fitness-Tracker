import { useEffect, useState } from "react";
import WorkoutCard from "../component/WorkoutCard";

function Home() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];
    setWorkouts(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = workouts.filter((w) => w.id !== id);
    localStorage.setItem("workouts", JSON.stringify(updated));
    setWorkouts(updated);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {workouts.length === 0 ? (
        <p>No workouts added yet.</p>
      ) : (
        workouts.map((w) => (
          <WorkoutCard key={w.id} workout={w} onDelete={handleDelete} />
        ))
      )}
    </div>
  );
}

export default Home;
