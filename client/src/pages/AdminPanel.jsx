import { useEffect, useState } from "react";
import API from "../services/api";

function AdminPanel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await API.get("/items");

    setItems(res.data);
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);

    fetchItems();
  };

  return (
    <div>
      <h1>Admin Panel</h1>

      {items.map((item) => (
        <div key={item._id}>
          <h2>{item.title}</h2>

          <button
            onClick={() =>
              deleteItem(item._id)
            }
          >
            Delete Item
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;