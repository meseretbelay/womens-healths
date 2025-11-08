import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "1rem",
        backgroundColor: "#111", // Dark background for navbar
        textAlign: "center",
      }}
    >
      <Link href="/" style={{ margin: "0 1rem", color: "#fff", textDecoration: "none" }}>
        Home
      </Link>
      <Link href="/problems" style={{ margin: "0 1rem", color: "#fff", textDecoration: "none" }}>
        Problems
      </Link>
      <Link href="/solutions" style={{ margin: "0 1rem", color: "#fff", textDecoration: "none" }}>
        Solutions
      </Link>
    </nav>
  );
}
