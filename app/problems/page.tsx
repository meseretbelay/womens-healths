import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

const problems = [
  { id: "dysmenorrhea", name: "Dysmenorrhea (Painful periods)" },
  { id: "menorrhagia", name: "Menorrhagia (Heavy bleeding)" },
  { id: "amenorrhea", name: "Amenorrhea (Absence of periods)" },
  { id: "pms", name: "PMS and PMDD (Mood and hormonal imbalance)" },
  { id: "irregularcycles", name: "Irregular cycles due to stress, poor nutrition, or illness" },
];

export default function Problems() {
  return (
    <div>
      <Navbar />
      <main
        style={{
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          minHeight: "80vh", // center vertically
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#000",
            marginBottom: "2rem",
          }}
        >
          Common Menstrual Problems
        </h1>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
        >
          {problems.map((problem) => (
            <li key={problem.id} style={{ marginBottom: "1rem" }}>
              <Link
                href={`/problems/${problem.id}`}
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  fontSize: "1.2rem",
                }}
              >
                {problem.name}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
