import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "2rem", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "3rem",
            fontStyle: "italic",
            fontWeight: "bold",
            color: "#000",
            marginBottom: "1rem",
          }}
        >
          Welcome to Womens Health
        </h1>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <p>
            This website is dedicated to educating and supporting women’s menstrual health. Explore common menstrual problems, tips for wellness, and healthy habits.
          </p>
          <p>
            Use the navigation above to learn more about common menstrual problems and how to maintain your health. Knowledge is power!
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
