import { useState } from "react";

function Hospitals() {
  const [selectedHospital, setSelectedHospital] = useState(null);

  const hospitals = [
    {
      id: 1,
      name: "Government General Hospital",
      location: "Chennai",
      phone: "044-12345678",
      address: "Park Town, Chennai",
      emergency: "Available 24/7",
      bloodBank: "Available",
    },
    {
      id: 2,
      name: "Apollo Hospital",
      location: "Chennai",
      phone: "044-23456789",
      address: "Greams Road, Chennai",
      emergency: "Available 24/7",
      bloodBank: "Available",
    },
    {
      id: 3,
      name: "City Care Hospital",
      location: "Coimbatore",
      phone: "0422-3456789",
      address: "RS Puram, Coimbatore",
      emergency: "Available 24/7",
      bloodBank: "Available",
    },
  ];

  const handleViewDetails = (hospital) => {
    setSelectedHospital(hospital);
  };

  const closeDetails = () => {
    setSelectedHospital(null);
  };

  return (
    <div className="hospital-page">

      <div className="hospital-header">
        <h1>Hospitals</h1>
        <p>
          Registered hospitals connected with our blood bank.
        </p>
      </div>

      <div className="hospital-grid">

        {hospitals.map((hospital) => (
          <div className="hospital-card" key={hospital.id}>

            <div className="hospital-icon">
              🏥
            </div>

            <h2>{hospital.name}</h2>

            <p>
              📍 {hospital.location}
            </p>

            <p>
              📞 {hospital.phone}
            </p>

            <button
              className="view-details-btn"
              onClick={() => handleViewDetails(hospital)}
            >
              View Details
            </button>

          </div>
        ))}

      </div>

      {/* DETAILS POPUP */}

      {selectedHospital && (
        <div className="hospital-overlay">

          <div className="hospital-modal">

            <button
              className="close-btn"
              onClick={closeDetails}
            >
              ✕
            </button>

            <div className="modal-icon">
              🏥
            </div>

            <h2>{selectedHospital.name}</h2>

            <div className="hospital-details">

              <p>
                <strong>📍 Location:</strong>{" "}
                {selectedHospital.location}
              </p>

              <p>
                <strong>📞 Phone:</strong>{" "}
                {selectedHospital.phone}
              </p>

              <p>
                <strong>🏠 Address:</strong>{" "}
                {selectedHospital.address}
              </p>

              <p>
                <strong>🚑 Emergency:</strong>{" "}
                {selectedHospital.emergency}
              </p>

              <p>
                <strong>🩸 Blood Bank:</strong>{" "}
                {selectedHospital.bloodBank}
              </p>

            </div>

            <button
              className="close-modal-btn"
              onClick={closeDetails}
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Hospitals;