import { Link } from "react-router-dom";

export default function Home() {
	return (
		<div style={{ padding: "40px", textAlign: "center", fontFamily: "Arial" }}>
			<h1>Welcome to the Todo App</h1>
			<p>Manage your todos efficiently with Redux</p>
			<nav style={{ marginTop: "20px" }}>
				<Link to="/todos" style={{ marginRight: "20px", textDecoration: "none", color: "#0066cc" }}>
					Go to Todos
				</Link>
				<Link to="/login" style={{ textDecoration: "none", color: "#0066cc" }}>
					Login
				</Link>
			</nav>
		</div>
	);
}