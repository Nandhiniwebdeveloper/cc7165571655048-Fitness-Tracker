import { useState, useEffect } from "react";

function WorkoutForm({ onAdd, initialData }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    duration: "",
    calories: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.duration) {
      return alert("Workout Name & Duration are required");
    }
    onAdd({ ...form, id: initialData?.id || Date.now() });
    setForm({ name: "", type: "", duration: "", calories: "" });
  };

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-6 shadow-md rounded-xl max-w-md mx-auto"
    >
      <h2 className="text-xl font-semibold mb-4">
        {initialData ? "Edit Workout" : "Add New Workout"}
      </h2>

      <input
        className="w-full p-2 border mb-3"
        type="text"
        name="name"
        placeholder="Workout Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        className="w-full p-2 border mb-3"
        type="text"
        name="type"
        placeholder="Workout Type (e.g. Cardio, Strength)"
        value={form.type}
        onChange={handleChange}
      />

      <input
        className="w-full p-2 border mb-3"
        type="number"
        name="duration"
        placeholder="Duration (minutes)"
        value={form.duration}
        onChange={handleChange}
      />

      <input
        className="w-full p-2 border mb-3"
        type="number"
        name="calories"
        placeholder="Calories Burned"
        value={form.calories}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 px-4 rounded"
      >
        {initialData ? "Update Workout" : "Add Workout"}
      </button>
    </form>
  );
}

export default WorkoutForm;

