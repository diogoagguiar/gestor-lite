import { useEffect, useState } from "react";
import { customers as mockCustomers } from "../_mock/customers";
import type { Customer } from "../_mock/customers";

export function useCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulando carregamento (como se fosse da API)
        setTimeout(() => {
            setCustomers(mockCustomers);
            setLoading(false);
        }, 1000);
    }, []);

    return {
        customers,
        loading,
    };
}
