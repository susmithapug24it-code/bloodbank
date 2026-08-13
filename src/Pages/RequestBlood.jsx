import "./RequestBlood.css";
import { useState } from "react";
import axios from "axios";
import "./RequestBlood.css";

function RequestBlood() {
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    units: 1,
    hospitalName: "",
    contactNumber: "",
    priority: "NORMAL",
  });

  const [loading, setLoading] = useState(false);
  const [availability, setAvailability] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setAvailability(null);
  };

  const handleUnitsChange = (value) => {
    const units = Math.max(1, Number(value));

    setForm({
      ...form,
      units,
    });

    setAvailability(null);
  };

  const increaseUnits = () => {
    handleUnitsChange(Number(form.units) + 1);
  };

  const decreaseUnits = () => {
    handleUnitsChange(Number(form.units) - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.patientName ||
      !form.bloodGroup ||
      !form.units ||
      !form.hospitalName ||
      !form.contactNumber
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setAvailability(null);

    try {
      // STEP 1: Check blood stock
      const stockResponse = await axios.get(
        "http://localhost:9091/blood-stock/search",
        {
          params: {
            bloodGroup: form.bloodGroup,
          },
        }
      );

      const stockList = Array.isArray(stockResponse.data)
        ? stockResponse.data
        : [];

      const totalAvailableUnits = stockList.reduce(
        (total, stock) => total + Number(stock.units || 0),
        0
      );

      const requiredUnits = Number(form.units);

      // STEP 2: Check availability
      if (totalAvailableUnits < requiredUnits) {
        setAvailability({
          available: false,
          totalUnits: totalAvailableUnits,
          requiredUnits,
        });

        alert(
          `Only ${totalAvailableUnits} unit(s) available. You requested ${requiredUnits} unit(s).`
        );

        return;
      }

      // STEP 3: Reduce blood stock
      await axios.post(
        "http://localhost:9091/blood-stock/request",
        null,
        {
          params: {
            bloodGroup: form.bloodGroup,
            requiredUnits,
          },
        }
      );

      // STEP 4: Save blood request
      const bloodRequest = {
        patientName: form.patientName,
        bloodGroup: form.bloodGroup,
        units: requiredUnits,
        hospitalName: form.hospitalName,
        contactNumber: form.contactNumber,
        priority: form.priority,
        status: "APPROVED",
      };

      await axios.post(
        "http://localhost:9091/blood-requests",
        bloodRequest
      );

      // STEP 5: Success
      setAvailability({
        available: true,
        totalUnits: totalAvailableUnits,
        requiredUnits,
      });

      alert("Blood request submitted successfully! 🩸");

      setForm({
        patientName: "",
        bloodGroup: "",
        units: 1,
        hospitalName: "",
        contactNumber: "",
        priority: "NORMAL",
      });
    } catch (error) {
      console.error("Request Blood Error:", error);
      console.error(
        "Backend Error Response:",
        error.response?.data
      );

      setAvailability({
        error: true,
      });

      if (error.response) {
        alert(
          "Blood request failed ❌\n" +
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
    <div className="request-page">
      {/* Hero Section */}
      <section className="request-hero">
        <div className="hero-content">
          <div className="hero-icon">🩸</div>

          <div>
            <h1>Request Blood</h1>
            <p>
              Request the required blood units from our blood bank.
            </p>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="request-info">
        <div className="info-card">
          <div className="info-icon">🩸</div>
          <h3>Blood Availability</h3>
          <p>
            Check available blood stock before submitting your
            request.
          </p>
        </div>

        <div className="info-card">
          <div className="info-icon">🚨</div>
          <h3>Emergency Request</h3>
          <p>
            Select emergency priority if blood is urgently required.
          </p>
        </div>

        <div className="info-card">
          <div className="info-icon">🏥</div>
          <h3>Hospital Support</h3>
          <p>
            Provide the hospital details so the request can be
            processed.
          </p>
        </div>
      </section>

      {/* Main Form */}
      <section className="request-form-section">
        <div className="request-form-card">
          <div className="blood-drop">🩸</div>

          <h2>Blood Request Form</h2>

          <p className="form-subtitle">
            Enter patient and blood requirement details.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Patient Name */}
            <div className="form-group">
              <label>Patient Name</label>

              <input
                type="text"
                name="patientName"
                value={form.patientName}
                onChange={handleChange}
                placeholder="Enter patient name"
                required
              />
            </div>

            {/* Blood Group */}
            <div className="form-group">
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
            </div>

            {/* Required Units */}
            <div className="form-group">
              <label>Required Units</label>

              <div className="units-control">
                <button
                  type="button"
                  className="unit-btn"
                  onClick={decreaseUnits}
                  disabled={form.units <= 1}
                >
                  −
                </button>

                <input
                  type="number"
                  name="units"
                  min="1"
                  value={form.units}
                  onChange={(e) =>
                    handleUnitsChange(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="unit-btn"
                  onClick={increaseUnits}
                >
                  +
                </button>
              </div>
            </div>

            {/* Hospital Name */}
            <div className="form-group">
              <label>Hospital Name</label>

              <input
                type="text"
                name="hospitalName"
                value={form.hospitalName}
                onChange={handleChange}
                placeholder="Enter hospital name"
                required
              />
            </div>

            {/* Contact Number */}
            <div className="form-group">
              <label>Contact Number</label>

              <input
                type="tel"
                name="contactNumber"
                value={form.contactNumber}
                onChange={handleChange}
                placeholder="Enter contact number"
                required
              />
            </div>

            {/* Priority */}
            <div className="form-group">
              <label>Priority</label>

              <div className="priority-options">
                <label
                  className={`priority-option ${
                    form.priority === "NORMAL"
                      ? "selected"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="priority"
                    value="NORMAL"
                    checked={form.priority === "NORMAL"}
                    onChange={handleChange}
                  />
                  <span>Normal</span>
                </label>

                <label
                  className={`priority-option emergency ${
                    form.priority === "EMERGENCY"
                      ? "selected"
                      : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="priority"
                    value="EMERGENCY"
                    checked={form.priority === "EMERGENCY"}
                    onChange={handleChange}
                  />
                  <span>🚨 Emergency</span>
                </label>
              </div>
            </div>

            {/* Availability Message */}
            {availability?.available === true && (
              <div className="success-message">
                ✅ Blood is available and your request was
                submitted successfully.
              </div>
            )}

            {availability?.available === false && (
              <div className="error-message">
                ❌ Not enough blood available.
                <br />
                Available: {availability.totalUnits} unit(s)
                <br />
                Required: {availability.requiredUnits} unit(s)
              </div>
            )}

            {availability?.error && (
              <div className="error-message">
                ❌ Unable to process the request. Please check
                whether the backend is running.
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="request-submit-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : "Request Blood"}
            </button>
          </form>

          <div className="secure-note">
            🔐 Your request information is securely processed.
          </div>
        </div>
      </section>
    </div>
  );
}

export default RequestBlood;