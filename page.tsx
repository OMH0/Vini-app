"use client";

import { useState } from "react";
import Image from "next/image";

export default function Page() {
  const courses = ["Java", "CSS", "Python"];
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() !== "") {
      setIsSubscribed(true);
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ===== LOGO ===== */}
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <Image
          src="/logo-2ie.png"
          alt="Logo 2iE"
          width={140}
          height={90}
          priority
        />
      </header>

      {/* ===== CONTENT ===== */}
      <main style={{ display: "flex", gap: "2rem" }}>
        {/* Fiche Étudiant */}
        <section
          style={{
            flex: 1,
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "6px",
          }}
        >
          <h2>Fiche Étudiant</h2>
          <p><strong>Nom :</strong> OUEDRAOGO</p>
          <p><strong>Prénom :</strong> Martin Hyacinthe</p>
          <p><strong>Email :</strong> martin@2ie-edu.org</p>
          <p><strong>Filière :</strong> Bachelor</p>
        </section>

        {/* Cours (MAP) */}
        <section
          style={{
            flex: 1,
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "6px",
          }}
        >
          <h2>Cours (MAP)</h2>
          <ul>
            {courses.map((course, index) => (
              <li key={index}>{course}</li>
            ))}
          </ul>
        </section>
      </main>

      {/* ===== NEWSLETTER ===== */}
      <footer style={{ marginTop: "2rem", textAlign: "center" }}>
        <h3>Newsletter</h3>

        {!isSubscribed ? (
          <>
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: "0.5rem", width: "220px" }}
            />
            <button
              onClick={handleSubscribe}
              style={{
                marginLeft: "1rem",
                padding: "0.5rem 1rem",
                cursor: "pointer",
              }}
            >
              OK
            </button>
          </>
        ) : (
          <p style={{ fontSize: "1.1rem", fontWeight: "bold" }}>
            Merci pour votre visite, au revoir 👋
          </p>
        )}
      </footer>
    </div>
  );
}
