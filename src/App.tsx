import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import WeatherApp from "./components/WeatherApp";
import StudentApp from "./components/StudentApp";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <Link to="/" className="nav-link">Trang chủ</Link>
          <Link to="/bai1" className="nav-link">Bài 1</Link>
          <Link to="/bai2" className="nav-link">Bài 2</Link>
          <Link to="/bai3" className="nav-link">Bài 3</Link>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bai1" element={<WeatherApp />} />
            <Route path="/bai2" element={<StudentApp />} />
            <Route path="/bai2/:id" element={<StudentDetail />} />
            <Route path="/bai3" element={<NewsApp />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
