import { Link } from "react-router-dom";          // <- NÃO esqueça desta linha!
import { useCustomerContext } from "../../../src/context/CustomersContext";

export default function CustomerIndex() {
    const { customers } = useCustomerContext();

    return (
        <div style={{ padding: "20px" }}>
            <h1>Clientes</h1>

            {/* BOTÃO -> Criar novo cliente */}
            <Link to="/clientes/novo">
                <button style={{ margin: "10px 0" }}>Novo Cliente</button>
            </Link>

            <table border={1} cellPadding={8}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Telefone</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.name}</td>
                            <td>{c.email}</td>
                            <td>{c.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
