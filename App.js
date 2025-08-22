
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import {
  PieChart,
  Pie,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

// ---------------- Dummy Data ----------------
const problemsData = [
  { id: 1, title: "Two Sum", category: "Arrays", difficulty: "Easy" },
  { id: 2, title: "Longest Substring", category: "Strings", difficulty: "Medium" },
  { id: 3, title: "Binary Tree Inorder", category: "Trees", difficulty: "Easy" },
  { id: 4, title: "Knapsack Problem", category: "DP", difficulty: "Hard" },
];

// ---------------- Navbar ----------------
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white shadow-lg">
      <h1 className="text-xl font-bold">🚀 DSA Tracker</h1>
      <div className="space-x-4">
        <Link to="/login" className="hover:text-yellow-400">Login</Link>
        <Link to="/problems" className="hover:text-yellow-400">Problems</Link>
        <Link to="/dashboard" className="hover:text-yellow-400">Dashboard</Link>
      </div>
    </nav>
  );
}

// ---------------- Login Page ----------------
function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Login Successful (Demo)");
    navigate("/problems");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

// ---------------- Problems Page ----------------
function Problems() {
  const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
  const [progress, setProgress] = useState(savedProgress);

  const toggleProblem = (id) => {
    const newProgress = { ...progress, [id]: !progress[id] };
    setProgress(newProgress);
    localStorage.setItem("progress", JSON.stringify(newProgress));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">📘 Problem List</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {problemsData.map((problem) => (
          <div
            key={problem.id}
            className="p-4 bg-white rounded-lg shadow flex items-center justify-between"
          >
            <div>
              <h3 className="font-semibold">{problem.title}</h3>
              <p className="text-sm text-gray-600">
                {problem.category} • {problem.difficulty}
              </p>
            </div>
            <input
              type="checkbox"
              checked={progress[problem.id] || false}
              onChange={() => toggleProblem(problem.id)}
              className="w-5 h-5"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- Dashboard Page ----------------
function Dashboard() {
  const progress = JSON.parse(localStorage.getItem("progress")) || {};
  const solvedCount = Object.values(progress).filter(Boolean).length;
  const unsolvedCount = problemsData.length - solvedCount;

  const difficultyStats = ["Easy", "Medium", "Hard"].map((diff) => ({
    name: diff,
    solved: problemsData.filter(
      (p) => p.difficulty === diff && progress[p.id]
    ).length,
  }));

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">📊 Dashboard</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="mb-4 font-semibold">Solved vs Unsolved</h3>
          <PieChart width={300} height={250}>
            <Pie
              data={[
                { name: "Solved", value: solvedCount },
                { name: "Unsolved", value: unsolvedCount },
              ]}
              dataKey="value"
              outerRadius={80}
              fill="#8884d8"
              label
            />
            <Tooltip />
          </PieChart>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="mb-4 font-semibold">Difficulty Wise Progress</h3>
          <BarChart width={350} height={250} data={difficultyStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="solved" fill="#82ca9d" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}

// ---------------- Main App ----------------
function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/problems" element={<Problems />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
