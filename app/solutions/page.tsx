import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Solutions() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "2rem", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#000",
            marginBottom: "1rem",
          }}
        >
          Solutions & Recommendations
        </h1>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li>Maintain a balanced diet rich in iron and calcium</li>
          <li>Practice regular physical activity</li>
          <li>Manage stress with yoga, rest, and mindfulness</li>
          <li>Consult healthcare providers when cycles are irregular</li>
          <li>Stay hydrated and track your cycle regularly</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
}
