import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useCustomerContext } from "../../../src/context/CustomersContext";
import {v4 as uuidv4} from "uuid";
type CustomerFormData = {
    name: string;
    email: string;
    phone: string;
};

export default function CreateCustomer() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CustomerFormData>();

    const { addCustomer } = useCustomerContext();
    const navigate = useNavigate();

    const onSubmit = (data: CustomerFormData) => {
        const newCustomer = {
            id: uuidv4(),
            ...data
        };
        addCustomer(newCustomer);
        navigate("/clientes");
        alert("Cliente cadastrado com sucesso!");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{ padding: "20px" }}>
                <h2>Cadastrar Cliente</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label>Nome:</label>
                        <input
                            {...register("name", { required: "Nome obrigatório" })}
                        />
                        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
                    </div>

                    <div>
                        <label>Email:</label>
                        <input
                            {...register("email", {
                                required: "Email obrigatório",
                                pattern: {
                                    value: /\S+@\S+\.\S+/,
                                    message: "Email inválido",
                                },
                            })}
                        />
                        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
                    </div>

                    <div>
                        <label>Telefone:</label>
                        <input
                            {...register("phone", { required: "Telefone obrigatório" })}
                        />
                        {errors.phone && <p style={{ color: "red" }}>{errors.phone.message}</p>}
                    </div>
                </form>
            </div>
            <button type="submit">Cadastrar</button>
        </form>
    );
}
