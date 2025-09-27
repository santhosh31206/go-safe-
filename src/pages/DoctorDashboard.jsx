function DoctorDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-green-100">
      <nav className="bg-green-700 text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">👨‍⚕️ Doctor Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          Manage Patient Records
        </h2>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-green-600">
          <h3 className="text-xl font-semibold text-green-700 mb-3">
            📝 Update Records
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Patient Email"
              className="w-full px-4 py-2 border rounded-lg"
            />
            <textarea
              placeholder="Update Medical Notes"
              className="w-full px-4 py-2 border rounded-lg"
              rows="4"
            ></textarea>
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
              Save Record
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
