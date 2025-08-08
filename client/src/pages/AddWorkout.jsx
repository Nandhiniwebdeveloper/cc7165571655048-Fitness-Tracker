import { useNavigate } from "react-router-dom";
import WorkoutForm from "../component/WorkoutForm";

function AddWorkout() {
  const navigate = useNavigate();

  const handleAdd = (workout) => {
    const existing = JSON.parse(localStorage.getItem("workouts")) || [];
    const updated = [...existing, workout];
    localStorage.setItem("workouts", JSON.stringify(updated));
    navigate("/");
  };

  return (
    <div>
      <WorkoutForm onAdd={handleAdd} />
    </div>
  );
}

export default AddWorkout;
