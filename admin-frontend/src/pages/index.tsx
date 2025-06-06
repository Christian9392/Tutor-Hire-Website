import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";

export default function Home() {
    interface Form {
        username: string;
        password: string
    }

    const { currentAdmin, login, isLoading } = useAuth();
    const router = useRouter();
    const [form, setForm] = useState<Form>({ username: "", password: "" });
    const [errors, setErrors] = useState({ message: "" });

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setForm((prevState) => ({ ...prevState, [name]: value }));
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setErrors({ message: "" });

        if (!form.username || !form.password) {
            setErrors((prev) => ({ ...prev, message: "Username and password are required." })); 
            return;
        }

        const success = await login(form.username, form.password);
        if (!success) {
            setErrors((prev) => ({ ...prev, message: "Invalid username or password. Please try again." }));
        }
    }

    useEffect(() => {
        if (!isLoading) { 
            if (currentAdmin) {
                router.push("/dashboard");
            }
        }
    }, [currentAdmin, isLoading, router]); 

    if (isLoading) {
        return <div>Loading authentication status...</div>;
    }


    if (currentAdmin) {
        return null;
    }

    return (
        <div>
            <div className="login-form">
                <h2 className="login-heading">Admin Login</h2>

                {errors.message && (<div className="error">{errors.message}</div>)}

                <input className="login-input"
                    type="text" 
                    name="username"
                    placeholder="Username"
                    maxLength={20}
                    value={form.username}
                    onChange={handleChange}
                />

                <input className="login-input"
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                />

                <button className="login-button" onClick={handleSubmit}>Login</button>
            </div>
        </div>
    );
}