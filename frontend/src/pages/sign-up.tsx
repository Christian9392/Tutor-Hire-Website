import { FormEvent, useState, ChangeEvent, useEffect } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";

export default function SignUp() {

    interface Form {
        username: string;
        email: string;
        roleType: string;
        password: string;
        confirmPassword: string;
    }

    const [form, setForm] = useState<Form>({ username: "", email: "", roleType: "", password: "", confirmPassword: ""});
    const [errors, setErrors] = useState({ username: "", email: "", roleType: "", password: "", confirmPassword: "", errorMessage: ""});
    const [registerSuccess, setRegisterSuccess] = useState<boolean>(false);
    const router = useRouter();

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }
    
    // handle role change 
    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }

    // validate username
      const validateUsername = (name: string) => {
        const nameRegex = /^[A-Za-z0-9\s]+$/;
        if (name && name.length >= 0 && name.length <= 20 && nameRegex.test(name)) {
            return true;
        }
        return false;
    }

    // validate email
    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // validate password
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


    // validate roletype
    const validateRoleType = (roleType: string) => {
        if(!roleType) {
            return false;
        }
        if (roleType === "Admin" || roleType === "Lecturer" || roleType === "Candidate") {
            return true;
        }
    }


    // Submit
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        setErrors({ username: "", email: "", roleType: "", password: "", confirmPassword: "", errorMessage: ""});


        // Validate name
        if (!validateUsername(form.username)) {
            setErrors((prev) => ({...prev, username: "Please enter a valid username"}));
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

        // Create user
        const success = await userService.createUser(form.username, form.password, form.email, form.roleType);
        if (!success) {
            setErrors((prev) => ({...prev, errorMessage: "Error creating user"}));
        }

        // Redirect user
        // setTimeout(() => {
        //     router.push("sign-in");
        // }, 2000)

        setRegisterSuccess(true);
        setTimeout(() => {
            router.push("sign-in");
        }, 2000)
    }

    return (
        
        <div className="login">

            {registerSuccess ? (
                <div className="login-item">Successful registration. Redirecting...</div>
            ) : (

            <div className="login-form">
                <h2 className="login-heading">Register</h2>

                {errors.errorMessage && (<div className="error">{errors.errorMessage}</div>)}

                <input className="login-input"
                    type="username"
                    name="username"
                    placeholder="Username"
                    required
                    maxLength={20}
                    value={form.username}
                    onChange={handleChange}/>
                    {errors.username && (<p className="error">{errors.username}</p>)}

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