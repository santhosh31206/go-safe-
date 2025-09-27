import { useState } from "react";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      // ✅ Signup logic
      if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
      }

      const user = { name, email, password };
      localStorage.setItem("user", JSON.stringify(user)); // save to localStorage
      alert("Signup successful 🎉 You can now login.");
      setIsSignup(false); // switch to login page
    } else {
      // ✅ Login logic
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser) {
        alert("No user found. Please sign up first.");
        return;
      }

      if (storedUser.email === email && storedUser.password === password) {
        alert(`Welcome back, ${storedUser.name}! ✅`);
        window.location.href = "/patient"; // redirect to patient dashboard
      } else {
        alert("Invalid email or password ❌");
      }
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-cyan-100 to-blue-200">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-cyan-200">
        <h2 className="text-3xl font-bold text-center mb-6 text-cyan-700 flex items-center justify-center gap-2">
          🏥 {isSignup ? "Sign Up" : "Login"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
          {isSignup && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              required
            />
          )}

          <button
            type="submit"
            className="w-full bg-cyan-600 text-white p-3 rounded-lg hover:bg-cyan-700 transition"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-cyan-700 font-semibold hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
