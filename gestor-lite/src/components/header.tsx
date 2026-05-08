import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header style={{ background: "#333", padding: "10px" }}>
            <nav>
                <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>Início</Link>
                <Link to="/clientes" style={{ color: "#fff" }}>Clientes</Link>
            </nav>
        </header>
    );
}
