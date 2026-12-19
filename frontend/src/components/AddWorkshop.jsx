
import { useState } from "react";

function AddWorkshop({ onWorkshopAdded }) {
  const [form, setForm] = useState({
    workshopName: "",
    trainerName: "",
    date: "",
    totalSeats: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !form.workshopName.trim() ||
      !form.trainerName.trim() ||
      !form.date ||
      !form.totalSeats
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (Number(form.totalSeats) < 1) {
      setMessage("Available seats must be at least 1.");
      return;
    }

    try {
      await onWorkshopAdded({
        ...form,
        totalSeats: Number(form.totalSeats)
      });

      setForm({
        workshopName: "",
        trainerName: "",
        date: "",
        totalSeats: ""
      });

      setMessage("Workshop added successfully!");
    } catch (error) {
      setMessage(error.message || "Unable to add workshop.");
    }
  };

  return (
    <form className="workshop-form" onSubmit={handleSubmit}>
      <h2>Add New Workshop</h2>

      <input
        name="workshopName"
        placeholder="Workshop Name"
        value={form.workshopName}
        onChange={handleChange}
        required
      />

      <input
        name="trainerName"
        placeholder="Trainer Name"
        value={form.trainerName}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        min={new Date().toLocaleDateString("en-CA")}
        required
      />

      <input
        type="number"
        name="totalSeats"
        placeholder="Available Seats"
        min="1"
        value={form.totalSeats}
        onChange={handleChange}
        required
      />

      <button type="submit">Create Workshop</button>

      {message && <p className="form-message">{message}</p>}
    </form>
  );
}

export default AddWorkshop;
