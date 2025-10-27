import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Home from "./components/Home";
import Add from "./components/Add";
import Update from "./components/Update";
import Delete from "./components/Delete";

function App() {
  return (
    <>
      <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center" }}>
        <h1 style={{ backgroundColor: "#f8f9fa", padding: "15px" }}>
          🎨 Portrait Art Shopping
        </h1>

        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            backgroundColor: "#ffe4e1",
            padding: "10px",
          }}
        >
          <Link style={linkStyle} to="/">Gallery</Link>
          <Link style={linkStyle} to="/add">Add Artwork</Link>
          <Link style={linkStyle} to="/update">Update Artwork</Link>
          <Link style={linkStyle} to="/delete">Delete Artwork</Link>
        </nav>

        <div style={{ marginTop: "30px", padding: "10px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<Add />} />
            <Route path="/update" element={<Update />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </div>

        <footer
          style={{
            backgroundColor: "#f1f1f1",
            padding: "10px",
            marginTop: "30px",
          }}
        >
          <p>© 2025 Portrait Art Shopping | Crafted with 🎨</p>
        </footer>
      </div>
    </>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#3c2a21",
  fontWeight: "bold",
  padding: "6px 12px",
  borderRadius: "6px",
  backgroundColor: "white",
  border: "1px solid #d4a373",
  transition: "all 0.2s ease-in-out",
};

export default App;
