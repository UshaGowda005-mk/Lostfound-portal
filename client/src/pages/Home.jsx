import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("All");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await API.get(
        "/items"
      );

      setItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const claimItem = async (id) => {
    try {
      await API.post("/claims", {
        user: user._id,
        item: id,
      });

      alert("Claim Request Sent");
    } catch (error) {
      console.log(error);
      alert("Error sending claim");
    }
  };

  const filteredItems = items.filter(
    (item) => {
      const matchSearch =
        item.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchCategory =
        category === "All" ||
        item.category === category;

      return (
        matchSearch &&
        matchCategory
      );
    }
  );

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>
        Campus Lost & Found Portal
      </h1>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        >
          <option value="All">
            All
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Books">
            Books
          </option>

          <option value="Bags">
            Bags
          </option>

          <option value="ID Cards">
            ID Cards
          </option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {filteredItems.map((item) => (
          <div
            key={item._id}
            style={{
              border:
                "1px solid #ccc",
              padding: "15px",
              borderRadius: "15px",
            }}
          >
            <img
              src={`http://localhost:5000/uploads/${item.image}`}
              alt=""
              width="100%"
              height="200"
              style={{
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2>{item.title}</h2>

            <p>
              {item.description}
            </p>

            <p>
              <strong>
                Category:
              </strong>{" "}
              {item.category}
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {item.status}
            </p>

            <button
              onClick={() =>
                claimItem(item._id)
              }
              style={{
                padding: "10px",
                background: "blue",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Claim Item
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;