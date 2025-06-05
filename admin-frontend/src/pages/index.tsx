
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Admin } from "../types/types";
import { adminService } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";

export default function Home() {

	interface Form {
        username: string;
        password: string
    }

	const {currentAdmin, login} = useAuth();
	const router = useRouter();
	const [form, setForm] = useState<Form>({ username: "", password: ""});
	const [errors, setErrors] = useState({ message: ""});
	const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);


	function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const {name, value} = e.target;
        setForm((prevState) => ({...prevState, [name]: value}))
    }

	async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setErrors({message: ""});

		if (!form.username || !form.password) {
			setErrors((prev) => ({...prev, message: "Invalid username or password. Please try again"}));
			return;
		}

        // Check if user credentials exist and are correct
		// console.log(form.username, form.password)
        const success = await login(form.username, form.password);
        if (!success) {
            setErrors((prev) => ({...prev, message: "Invalid username or password. Please try again"}));
			setIsLoggedIn(false);
        }
		else {
			setIsLoggedIn(true);
		}
    }

	// Redirect user if they are logged in 
	useEffect(() => {
		if (currentAdmin) {
			router.push("/dashboard")
		}
	}, [currentAdmin])


  	return (
		<div>
			Hello world
			{currentAdmin?.user.email}
			
			<div className="login-form">
				<h2 className="login-heading">Admin Login</h2>

				{errors.message && (<div className="error">{errors.message}</div>)}

				<input className="login-input"
					type="username"
					name="username"
					placeholder="Username"
					maxLength={20}
					value={form.username}
					onChange={handleChange}/>

				<input className="login-input"
					id="password"
					type="password"
					name="password"
					placeholder="Password"
					value={form.password}
					onChange={handleChange}/>

				<button className="login-button" onClick={handleSubmit}>Login</button>
			</div>

		</div>
  	)
}