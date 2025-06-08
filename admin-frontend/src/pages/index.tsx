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
        return (
            <div style={{ 
                minHeight: '100vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: '#f5f5f5'
            }}>
                <div className="admin-card" style={{ padding: '40px', textAlign: 'center' }}>
                    <h3>Loading authentication status...</h3>
                </div>
            </div>
        );
    }

    if (currentAdmin) {
        return null;
    }

    return (
        <div style={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            background: '#f5f5f5',
            padding: '20px'
        }}>
            <div className="admin-card" style={{ width: '100%', maxWidth: '400px' }}>
                <div className="admin-card-header" style={{ textAlign: 'center' }}>
                    <div className="admin-logo" style={{ justifyContent: 'center', marginBottom: '10px' }}>
                        <div className="admin-logo-icon">TT</div>
                        <div className="admin-logo-text">Admin</div>
                    </div>
                    <h2 className="admin-card-title">Admin Login</h2>
                    <p style={{ color: '#666', margin: '5px 0 0 0', fontSize: '0.9rem' }}>
                        Sign in to access the admin dashboard
                    </p>
                </div>

                <div className="admin-card-body">
                    {errors.message && (
                        <div style={{ 
                            background: '#ffebee', 
                            color: '#d32f2f', 
                            padding: '12px', 
                            borderRadius: '6px', 
                            marginBottom: '20px',
                            border: '1px solid #ffcdd2',
                            fontSize: '0.9rem'
                        }}>
                            {errors.message}
                        </div>
                    )}

                    <div>
                        <div className="admin-form-group">
                            <label className="admin-form-label" htmlFor="username">
                                Username
                            </label>
                            <input 
                                className="admin-form-input"
                                id="username"
                                type="text" 
                                name="username"
                                placeholder="Enter your username"
                                maxLength={20}
                                value={form.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="admin-form-group">
                            <label className="admin-form-label" htmlFor="password">
                                Password
                            </label>
                            <input 
                                className="admin-form-input"
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="admin-form-group" style={{ marginBottom: '0' }}>
                            <button 
                                onClick={handleSubmit}
                                className="admin-btn admin-btn-primary"
                                style={{ width: '100%', padding: '12px' }}
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ 
                    padding: '20px', 
                    textAlign: 'center', 
                    borderTop: '1px solid #eee',
                    background: '#f8f9fa',
                    fontSize: '0.8rem',
                    color: '#666'
                }}>
                    TT Admin Dashboard - Secure Access Required
                </div>
            </div>
        </div>
    );
}