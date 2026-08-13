import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./Pages/Dashboard";
import Donate from "./Pages/Donate";
import FindBlood from "./Pages/FindBlood";
import Hospitals from "./Pages/Hospitals";
import Login from "./Pages/Login";
import RequestBlood from "./Pages/RequestBlood";
import Contact from "./Pages/Contact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/find-blood" element={<FindBlood />} />
        <Route path="/request-blood" element={<RequestBlood />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;