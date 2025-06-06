import { ChangeEvent, FormEvent, useEffect, useState } from "react";
// import { Admin } from "../types/types"; // Not directly used in this component's logic
// import { adminService } from "../services/api"; // Not directly used in this component's logic
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";

export default function Home() {
    interface Form {
        username: string;
        password: string
    }

    const { currentAdmin, login, isLoading } = useAuth(); // Destructure isLoading
    const router = useRouter();
    const [form, setForm] = useState<Form>({ username: "", password: "" });
    const [errors, setErrors] = useState({ message: "" });
    // const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // This state is redundant with currentAdmin

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setForm((prevState) => ({ ...prevState, [name]: value }));
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setErrors({ message: "" });

        if (!form.username || !form.password) {
            setErrors((prev) => ({ ...prev, message: "Username and password are required." })); // More specific message
            return;
        }

        const success = await login(form.username, form.password);
        if (!success) {
            setErrors((prev) => ({ ...prev, message: "Invalid username or password. Please try again." }));
            // setIsLoggedIn(false); // Redundant
        }
        // else { setIsLoggedIn(true); } // Redundant, currentAdmin will update and trigger redirect
    }

    // Redirect user if they are logged in and authentication status is determined
    useEffect(() => {
        if (!isLoading) { // Only run this logic once isLoading is false
            if (currentAdmin) {
                router.push("/dashboard");
            }
        }
    }, [currentAdmin, isLoading, router]); // Added isLoading and router to dependency array

    // Show loading state while authentication status is being determined
    if (isLoading) {
        return <div>Loading authentication status...</div>;
    }

    // If already logged in and not loading, prevent rendering login page
    // The useEffect above will handle the redirect, this prevents a flicker
    if (currentAdmin) {
        return null;
    }

    return (
        <div>
            {/* "Hello world" and email display should likely be removed from login page */}
            {/* Hello world */}
            {/* {currentAdmin?.user.email} */}

            <div className="login-form">
                <h2 className="login-heading">Admin Login</h2>

                {errors.message && (<div className="error">{errors.message}</div>)}

                <input className="login-input"
                    type="text" // Changed type to text for username, it's not an email field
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