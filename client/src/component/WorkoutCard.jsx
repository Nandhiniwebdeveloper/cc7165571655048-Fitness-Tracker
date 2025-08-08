import { useNavigate } from 'react-router-dom';

function WorkoutCard({ workout, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-md rounded-xl p-4 text-gray-800">
      <h2 className="text-xl font-semibold">{workout.name}</h2>
      <p>
        <strong>Type:</strong> {workout.type}
      </p>
      <p>
        <strong>Duration:</strong> {workout.duration} mins
      </p>
      <p>
        <strong>Calories:</strong> {workout.calories} kcal
      </p>
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => navigate(`/edit/${workout.id}`)}
          className="bg-yellow-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(workout.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default WorkoutCard;
