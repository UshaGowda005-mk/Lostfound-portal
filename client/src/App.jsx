import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import AddItem from "./pages/AddItem";
import Claims from "./pages/Claims";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/add-item"
          element={<AddItem />}
        />

        <Route
          path="/claims"
          element={<Claims />}
        />

        <Route
          path="/admin"
          element={<AdminPanel />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;