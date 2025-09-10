import React from "react";
import { Link } from "react-router-dom";

export default function Login() {


  return (
    <div style={{ display: "flex", justifyContent: "center", height: "650px" }}>
      <form
        style={{
          width: "350px",
          height: "350px",
          background: "#fff",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login account</h2>

        <div style={{ marginBottom: "15px" }}>
          <label>Your email</label>
          <input
            type="email"
            name="email"
            placeholder="name@company.com"
            style={{
              width: "93%",
              padding: "10px",
              marginTop: "5px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              background: "#F1F2F4",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="........"
            style={{
              width: "93%",
              padding: "10px",
              marginTop: "5px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              background: "#F1F2F4",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Login an account
        </button>

        <p style={{ marginTop: "10px", textAlign: "center" }}>
          Don’t have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#6B7281",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
