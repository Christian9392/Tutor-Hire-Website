import { FormEvent, useState, ChangeEvent, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";

export default function SignIn() {

    interface Form {
        email: string;
        password: string
    }

    const [form, setForm] = useState<Form>({ email: "", password: ""});
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const router = useRouter();
    const { login, currentUser } = useAuth();

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }

    const [errors, setErrors] = useState({
        email: "",
        password: "",
        message: ""
      });

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      };
    
      const validatePassword = (password: string) => {
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const isLongEnough = password.length >= 8;
    
        return hasUpperCase && hasLowerCase && hasNumber && isLongEnough;
      };

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        setErrors({email: "", password: "", message: ""});

        // Validate email
        if (!validateEmail(form.email)) {
            setErrors((prev) => ({
            ...prev,
            email: "Please enter a valid email address",
            }));
            return;
        }
    
        // Validate password
        if (!validatePassword(form.password)) {
            setErrors((prev) => ({
            ...prev,
            password:
                "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number",
            }));
            return;
        }

        // Check if user credentials exist and are correct
        const success = await login(form.email, form.password);
        if (!success) {
            setErrors((prev) => ({...prev, message: "Invalid username or password. Please try again"}));

            setIsLoggedIn(false);
        }
        else {
            setIsLoggedIn(true);
        }
    }

    // Re route user based on if they are tutor or lecturer
    useEffect(() => {
        if(isLoggedIn && currentUser) {

            setTimeout(() => {
                if(currentUser.userRole == "Candidate") {
                    router.push("tutors");
                }
                else if (currentUser.userRole == "Lecturer") {
                    router.push("lecturers");
                }
            }, 2000)
        }
    }, [isLoggedIn, currentUser])

    return (
        <div className="login">

            {isLoggedIn ? (
                <div className="login-item">Successful login. Redirecting...</div>
            ) : (

                <div className="login-form">

                    <h2 className="login-heading">Login</h2>

                    {errors.message && (<div className="error">{errors.message}</div>)}

                    <input className="login-input"
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        value={form.email}
                        onChange={handleChange}/>
                        {errors.email && (<p className="error">{errors.email}</p>)}

                    <input className="login-input"
                        id="password"
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                        value={form.password}
                        onChange={handleChange}/>
                        {errors.password && (<p className="error">{errors.password}</p>)}

                    <button className="login-button" onClick={handleSubmit}>Login</button>

                    <a className="login-registerbtn" href="sign-up">Don&apos;t have an account? Register here.</a>
                </div>
            )}
        </div>
    );
}