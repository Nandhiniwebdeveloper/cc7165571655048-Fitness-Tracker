import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import WorkoutForm from "../component/WorkoutForm";

function EditWorkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];
    const found = stored.find((w) => w.id === parseInt(id));
    if (!found) return navigate("/");
    setWorkout(found);
  }, [id, navigate]);

  const handleUpdate = (updatedWorkout) => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];
    const updatedList = stored.map((w) =>
      w.id === parseInt(id) ? updatedWorkout : w
    );
    localStorage.setItem("workouts", JSON.stringify(updatedList));
    navigate("/");
  };

  return (
    <div>
      {workout && <WorkoutForm onAdd={handleUpdate} initialData={workout} />}
    </div>
  );
}

export default EditWorkout;
