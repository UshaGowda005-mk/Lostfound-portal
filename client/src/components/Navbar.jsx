import {
  Link,
  useNavigate,
} from "react-router-dom";

import { FaUserCircle } from "react-icons/fa";

import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [open, setOpen] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

    window.location.reload();
  };

  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
      }}
    >
      <Link
        to="/dashboard"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Campus Lost & Found
      </Link>

      {!user ? (
        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration:
                "none",
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              color: "white",
              textDecoration:
                "none",
            }}
          >
            Register
          </Link>
        </div>
      ) : (
        <div
          style={{
            position: "relative",
          }}
        >
          <div
            onClick={() =>
              setOpen(!open)
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
            }}
          >
            <FaUserCircle size={30} />

            <span>{user.name}</span>
          </div>

          {open && (
            <div
              style={{
                position:
                  "absolute",
                right: 0,
                top: "40px",
                background:
                  "white",
                color: "black",
                padding: "10px",
                borderRadius:
                  "10px",
                width: "180px",
              }}
            >
              <p
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate(
                    "/dashboard"
                  )
                }
              >
                Dashboard
              </p>

              <p
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate("/home")
                }
              >
                Search Items
              </p>

              <p
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate(
                    "/add-item"
                  )
                }
              >
                Add Item
              </p>

              <p
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate(
                    "/claims"
                  )
                }
              >
                Claims
              </p>

              <p
                style={{
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate("/admin")
                }
              >
                Admin Panel
              </p>

              <hr />

              <p
                style={{
                  cursor: "pointer",
                  color: "red",
                }}
                onClick={logout}
              >
                Logout
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Navbar;
