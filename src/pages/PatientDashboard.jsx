function PatientDashboard() {
  const user = JSON.parse(localStorage.getItem("user")); // get user details

  return (
    <div className="min-h-screen bg-gradient-to-r from-cyan-50 to-blue-100">
      {/* Navbar */}
      <nav className="bg-cyan-700 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold flex items-center gap-2">
          🏥 Health Records System
        </h1>
        <div>
          <span className="mr-4">Hi, {user?.name || "Patient"}</span>
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-cyan-800 mb-6">
          Patient Dashboard
        </h2>

        <p className="text-gray-600 mb-8">
          Welcome! Here you can view your <b>medical history</b>,{" "}
          <b>prescriptions</b>, and <b>lab reports</b>.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Medical History */}
          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-cyan-600">
            <h3 className="text-xl font-semibold text-cyan-700 mb-3">
              📋 Medical History
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>✔ Diabetes - Diagnosed 2020</li>
              <li>✔ Hypertension - Ongoing treatment</li>
              <li>✔ Allergy: Penicillin</li>
            </ul>
          </div>

          {/* Prescriptions */}
          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-green-600">
            <h3 className="text-xl font-semibold text-green-700 mb-3">
              💊 Prescriptions
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>Metformin - 500mg daily</li>
              <li>Amlodipine - 5mg daily</li>
              <li>Vitamin D - Weekly supplement</li>
            </ul>
          </div>

          {/* Lab Reports */}
          <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-600">
            <h3 className="text-xl font-semibold text-blue-700 mb-3">
              🧪 Lab Reports
            </h3>
            <ul className="text-gray-600 space-y-2">
              <li>Blood Test - Jan 2025 ✅</li>
              <li>X-Ray - Dec 2024 ✅</li>
              <li>ECG - Sep 2024 ❌</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
