import { FormEvent, useState, ChangeEvent, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/router";


export default function SignUp() {

    interface Form {
        email: string;
        name: string;
        roleType: string;
        password: string;
        confirmPassword: string;
    }

    const [form, setForm] = useState<Form>({ email: "", name: "", roleType: "", password: "", confirmPassword: ""});
    const [errors, setErrors] = useState({ email: "", name: "", roleType: "", password: "", confirmPassword: "", errorMessage: ""});
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const router = useRouter();
    const { login, user } = useAuth();

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }
    
    // handle role change 
    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }


    const validateName = (name: string) => {
        if (name && name.length >= 0 && name.length <= 30) {
            return true;
        }
        return false;
    }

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

    // check if password and confirmPassword are the same
    const validateConfirmPassword = (password: string, confirmPassword: string) => {    
        return(password === confirmPassword);
    }

    const validateRoleType = (roleType: string) => {
        if(!roleType) {
            return false;
        }
        if (roleType === "Lecturer" || roleType === "Candidate" || roleType === "Admin") {
            return true;
        }
    }



    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        setErrors({ email: "", name: "", roleType: "", password: "", confirmPassword: "", errorMessage: ""});


        // Validate name
        if (!validateName(form.name)) {
            setErrors((prev) => ({...prev, name: "Please enter a valid name"}));
            return;
        }
        
        // Validate email
        if (!validateEmail(form.email)) {
            setErrors((prev) => ({...prev, email: "Please enter a valid email address"}));
            return;
        }
        // Validate password
        if (!validatePassword(form.password)) {
            setErrors((prev) => ({...prev, password: "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number"}));
            return;
        }

        // Validate confirm password
        if (!validateConfirmPassword(form.password, form.confirmPassword)) {
            setErrors((prev) => ({...prev, confirmPassword: "Passwords do not match"}));
            return;
        }

        // Validate role type
        if (!validateRoleType(form.roleType)) {
            setErrors((prev) => ({...prev, roleType: "Please select a role"}));
            return;
        }
        // Check if user credentials exist and are correct
        // const success = await login(form.email, form.password);
        // if (!success) {
        //     setErrors((prev) => ({...prev, errorMessage: "Invalid username or password. Please try again"}));

        //     setIsLoggedIn(false);
        // }
        // else {
        //     setIsLoggedIn(true);
        // }
    }

    // Re route user based on if they are tutor or lecturer
    useEffect(() => {
        if(isLoggedIn && user) {

            setTimeout(() => {
                if(user.roleInfo == "Candidate") {
                    router.push("tutors");
                }
                else if (user.roleInfo == "Lecturer") {
                    router.push("lecturers");
                }
            }, 2000)
        }
    }, [isLoggedIn, user])

    return (
        <div className="login">

            {isLoggedIn ? (
                <div className="login-item">Successful login. Redirecting...</div>
            ) : (

                <div className="login-form">

                    <h2 className="login-heading">Register</h2>

                    {errors.errorMessage && (<div className="error">{errors.errorMessage}</div>)}

                    <input className="login-input"
                        type="name"
                        name="name"
                        placeholder="Name"
                        required
                        value={form.name}
                        onChange={handleChange}/>
                        {errors.name && (<p className="error">{errors.name}</p>)}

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

                    <input className="login-input"
                        id="confirmPassword"
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        required
                        value={form.confirmPassword}
                        onChange={handleChange}/>
                        {errors.confirmPassword && (<p className="error">{errors.confirmPassword}</p>)}

                        <div className="login-dropdown">
                            <h3>Register for a role</h3>
                            <select value={form.roleType} onChange={handleRoleChange} className="form-select" name="roleType">
                                <option value="">Select a role</option>
                                <option value="Candidate">Candidate</option>
                                <option value="Lecturer">Lecturer</option>
                                <option value="Admin">Admin</option>
                            </select>
                            {errors.roleType && <p className="error">{errors.roleType}</p>}
                        </div>

                        <button className="login-button" onClick={handleSubmit}>Register</button>

                    <a className="login-registerbtn" href="sign-in">Already have an account? Login here.</a>
                </div>
            )}
        </div>
    );
}