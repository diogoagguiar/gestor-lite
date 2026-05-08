export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
}

export const customers: Customer[] = [
    {
        id: "1",
        name: "João Silva",
        email: "joao@gmail.com",
        phone: "11999999999",
    },
    {
        id: "2",
        name: "Maria Oliveira",
        email: "maria@gmail.com",
        phone: "11888888888",
    },
];
