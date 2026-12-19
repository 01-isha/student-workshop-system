
import { useState } from "react";

function RegisterForm({ workshopId, onRegister }) {
  const [form, setForm] = useState({
    name: "",
    rollNo: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError(false);

    try {
      const result = await onRegister(workshopId, form);

      setMessage(result.message || "Registration successful!");
      setForm({ name: "", rollNo: "" });
    } catch (err) {
      setError(true);
      setMessage(
        err.response?.data?.message || "Registration failed. Try again."
      );
    }
  };

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <h3>Register for this workshop</h3>

      <input
        type="text"
        placeholder="Student Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
        required
      />

      <input
        type="text"
        placeholder="Roll Number"
        value={form.rollNo}
        onChange={(e) =>
          setForm({ ...form, rollNo: e.target.value })
        }
        required
      />

      <button type="submit">Register Now</button>

      {message && (
        <p className={error ? "error-message" : "success-message"}>
          {message}
        </p>
      )}
    </form>
  );
}

export default RegisterForm;
