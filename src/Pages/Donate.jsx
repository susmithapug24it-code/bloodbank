import { useState } from "react";
import axios from "axios";

function Donate() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.age ||
      !form.bloodGroup ||
      !form.phone ||
      !form.email
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const donorData = {
        name: form.name,
        age: Number(form.age),
        bloodGroup: form.bloodGroup,
        phone: form.phone,
        email: form.email,
      };

      const response = await axios.post(
        "http://localhost:9091/donors",
        donorData
      );

      console.log("Donor saved:", response.data);

      alert(
        "Donation registration successful! Donor details saved. ✅"
      );

      setForm({
        name: "",
        age: "",
        bloodGroup: "",
        phone: "",
        email: "",
      });
    } catch (error) {
      console.error("Error saving donor:", error);

      if (error.response) {
        console.error("Backend response:", error.response.data);

        alert(
          "Failed to save donor ❌\n" +
            (error.response.data?.message ||
              "Please check the backend.")
        );
      } else {
        alert(
          "Backend connection failed ❌\n" +
            "Make sure Spring Boot is running on port 9091."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h1>Donate Blood</h1>

        <p>Register yourself as a blood donor.</p>

        <form onSubmit={handleSubmit} className="main-form">
          <label>Full Name</label>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Age</label>

          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter your age"
            required
          />

          <label>Blood Group</label>

          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

          <label>Phone Number</label>

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />

          <button
            className="primary-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Saving..." : "Register Donation"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Donate;
