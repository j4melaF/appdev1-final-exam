import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [users, setUsers] = useState([]);

	const BASE_URL = typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE_URL
		? import.meta.env.VITE_API_BASE_URL
		: "https://jsonplaceholder.typicode.com";

	const LOGIN_PASSWORD = typeof import.meta !== "undefined" && import.meta.env
		? import.meta.env.VITE_LOGIN_PASSWORD || ""
		: "";

	useEffect(() => {
		let mounted = true;
		setLoading(true);
		// Fetch only 3 users
		axios.get(`${BASE_URL}/users?_limit=3`).then((res) => {
			if (!mounted) return;
			setUsers(res.data || []);
			setLoading(false);
		}).catch((err) => {
			if (!mounted) return;
			setError(err?.message || String(err));
			setLoading(false);
		});
		return () => { mounted = false; };
	}, [BASE_URL]);

	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(false);
		setError(null);
		// simple validation: check if email matches one of the loaded users
		const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
		if (!found) {
			setError("No user with that email (allowed list is the first 3 users from the API)");
			return;
		}
		// validate password against env variable
		if (!LOGIN_PASSWORD) {
			setError("No login password configured in environment. Set VITE_LOGIN_PASSWORD in your .env.");
			return;
		}
		if (password !== LOGIN_PASSWORD) {
			setError("Invalid password");
			return;
		}

		// success
		setSubmitted(true);
		// navigate to todos page
		navigate("/todos");
	};

	return (
		<div style={{ padding: "40px", maxWidth: "400px", margin: "0 auto", fontFamily: "Arial" }}>
			<h1>Login</h1>
			{loading && <p>Loading users...</p>}
			{error && <p style={{ color: "red" }}>{error}</p>}
			{submitted && <p style={{ color: "green" }}>Login successful</p>}
			<form onSubmit={handleSubmit}>
				<div style={{ marginBottom: "15px" }}>
					<label style={{ display: "block", marginBottom: "5px" }}>Email:</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
						style={{
							width: "100%",
							padding: "8px",
							boxSizing: "border-box",
							fontSize: "14px"
						}}
					/>
				</div>
				<div style={{ marginBottom: "20px" }}>
					<label style={{ display: "block", marginBottom: "5px" }}>Password:</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
						style={{
							width: "100%",
							padding: "8px",
							boxSizing: "border-box",
							fontSize: "14px"
						}}
					/>
				</div>
				<button
					type="submit"
					style={{
						width: "100%",
						padding: "10px",
						background: "#0066cc",
						color: "white",
						border: "none",
						borderRadius: "4px",
						cursor: "pointer",
						fontSize: "16px"
					}}
				>
					Login
				</button>
			</form>
			<nav style={{ marginTop: "20px", textAlign: "center" }}>
				<Link to="/" style={{ textDecoration: "none", color: "#0066cc" }}>
					Back to Home
				</Link>
			</nav>
		</div>
	);
}
