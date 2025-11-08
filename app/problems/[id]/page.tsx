"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

export default function ProblemDetail() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/problems/${id}`)
        .then((res) => res.json())
        .then(setData)
        .catch(() => setData({ error: true }));
    }
  }, [id]);

  return (
    <div>
      <Navbar />
      <main
        style={{
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {data ? (
          data.error ? (
            <p>❌ Failed to load problem.</p>
          ) : (
            <>
              <h1
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  marginBottom: "1rem",
                }}
              >
                {data.problem}
              </h1>
              <h2 style={{ fontSize: "1.5rem" }}>Solution:</h2>
              <p style={{ fontSize: "1.2rem" }}>{data.solution}</p>
            </>
          )
        ) : (
          <p>Loading...</p>
        )}
      </main>
      <Footer />
    </div>
  );
}
