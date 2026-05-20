import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div
      style={{
        padding: "40px",
      }}
    >
      <h1>
        Welcome, {user?.name}
      </h1>

      <p>
        Campus Lost & Found Portal
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          onClick={() =>
            navigate("/home")
          }
          style={{
            padding: "30px",
            background: "#2563eb",
            color: "white",
            borderRadius: "15px",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <h2>Search Items</h2>
        </div>

        <div
          onClick={() =>
            navigate("/add-item")
          }
          style={{
            padding: "30px",
            background: "#16a34a",
            color: "white",
            borderRadius: "15px",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <h2>Add Item</h2>
        </div>

        <div
          onClick={() =>
            navigate("/claims")
          }
          style={{
            padding: "30px",
            background: "#ea580c",
            color: "white",
            borderRadius: "15px",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <h2>Claims</h2>
        </div>

        <div
          onClick={() =>
            navigate("/admin")
          }
          style={{
            padding: "30px",
            background: "#7c3aed",
            color: "white",
            borderRadius: "15px",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <h2>Admin Panel</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;