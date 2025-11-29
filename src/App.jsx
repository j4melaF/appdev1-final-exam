import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Todos from "./pages/Todos.jsx";

// Use Vite base url so routing works when app is served from a subpath
const BASENAME = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
  ? import.meta.env.BASE_URL
  : '/';

export default function App() {
  return (
    <BrowserRouter basename={BASENAME}>
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/todos" element={<Todos />} />
     </Routes>
    </BrowserRouter>
  )
}