import React from "react";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#07090f",
        color: "white",
        fontFamily: "sans-serif",
        padding: "24px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        Wibuku Style Anime Website
      </h1>

      <div
        style={{
          marginTop: "20px",
          background: "#111318",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1200&auto=format&fit=crop"
          style={{
            width: "100%",
            height: "240px",
            objectFit: "cover",
          }}
        />

        <div style={{ padding: "20px" }}>
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            Isekai Nonbiri Nouka
          </h2>

          <p
            style={{
              opacity: 0.7,
              marginTop: "8px",
            }}
          >
            Anime streaming UI style seperti aplikasi Wibuku
          </p>

          <button
            style={{
              marginTop: "20px",
              background: "#0ea5e9",
              border: "none",
              color: "white",
              padding: "14px 24px",
              borderRadius: "999px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Tonton Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
