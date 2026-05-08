import { Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import CustomerIndex from "../pages/customers/customerIndex";
import CreateCustomer from "../pages/customers/createCustomer";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clientes" element={<CustomerIndex />} />
            <Route path="/clientes/novo" element={<CreateCustomer />} />
        </Routes>
    );
}
