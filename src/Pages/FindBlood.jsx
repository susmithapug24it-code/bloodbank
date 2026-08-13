import { useState } from "react";
import axios from "axios";

function FindBlood() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [bloodStocks, setBloodStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!bloodGroup) {
      alert("Please select a blood group");
      return;
    }

    setLoading(true);

    setSearched(true);
    setBloodStocks([]);

    try {
      const response = await axios.get(
        "http://localhost:9091/blood-stock/search",
        {
          params: {
            bloodGroup: bloodGroup,
          },
        }
      );

      console.log("Blood Stock Response:", response.data);

      setBloodStocks(response.data);
    } catch (error) {
      console.error("Blood Stock Search Error:", error);

      alert("Backend connection failed ❌");
      setBloodStocks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-container find-blood-container">

        <h1>Find Blood</h1>

        <p>Search for available blood stock.</p>

        <form onSubmit={handleSearch} className="main-form">

          <label>Blood Group</label>

          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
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

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? "Searching..." : "🔍 Search Blood"}
          </button>

        </form>
      </div>

      {searched && !loading && (
        <div className="blood-result-container">

          {bloodStocks.length > 0 ? (
            <>
              <div className="available-message">
                🩸 <strong>{bloodGroup} Blood Available!</strong>

                <span>
                  {bloodStocks.length} hospital(s) found
                </span>
              </div>

              <div className="donor-list">

                {bloodStocks.map((stock) => (
                  <div className="donor-card" key={stock.id}>

                    <div className="donor-icon">
                      🩸
                    </div>

                    <div className="donor-info">

                      <h3>{stock.hospitalName}</h3>

                      <p>
                        <strong>Blood Group:</strong>{" "}
                        {stock.bloodGroup}
                      </p>

                      <p>
                        <strong>Location:</strong>{" "}
                        {stock.location}
                      </p>

                      <p>
                        <strong>Available Units:</strong>{" "}
                        {stock.units}
                      </p>

                    </div>

                  </div>
                ))}

              </div>
            </>
          ) : (
            <div className="not-available-message">

              <div className="not-available-icon">
                🩸
              </div>

              <h2>
                {bloodGroup} Blood Not Available
              </h2>

              <p>
                Sorry, no blood stock found for{" "}
                <strong>{bloodGroup}</strong>.
              </p>

              <p>
                Please try another blood group.
              </p>

            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default FindBlood ;
