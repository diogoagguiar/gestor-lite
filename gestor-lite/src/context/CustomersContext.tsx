import { createContext, useContext, useState } from "react";
import { customers as initialCustomers } from "../_mock/customers";
import type { ReactNode } from "react";
import type { Customer } from "../_mock/customers";

type CustomerContextType = {
    customers: Customer[];
    addCustomer: (customer: Customer) => void;
};

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export function CustomerProvider({ children }: { children: ReactNode }) {
    const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

    const addCustomer = (customer: Customer) => {
        setCustomers((prev) => [...prev, customer]);
    };

    return (
        <CustomerContext.Provider value={{ customers, addCustomer }}>
            {children}
        </CustomerContext.Provider>
    );
}

export function useCustomerContext() {
    const context = useContext(CustomerContext);
    if (!context) throw new Error("useCustomerContext deve estar dentro do CustomerProvider");
    return context;
}
