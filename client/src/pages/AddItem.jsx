import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AddItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    status: "Lost",
  });

  const [image, setImage] = useState(null);

  const addItem = async () => {
    try {
      const data = new FormData();

      data.append("title", form.title);
      data.append(
        "description",
        form.description
      );
      data.append(
        "category",
        form.category
      );
      data.append(
        "location",
        form.location
      );
      data.append(
        "status",
        form.status
      );

      data.append("image", image);

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      data.append("user", user._id);

      await API.post("/items", data);

      alert("Item Added Successfully");

      navigate("/home");
    } catch (error) {
      console.log(error);
      alert("Error adding item");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>Add Lost / Found Item</h1>

      <input
        type="text"
        placeholder="Item Name"
        onChange={(e) =>
          setForm({
            ...form,
            title: e.target.value,
          })
        }
      />

      <br />
      <br />

      <textarea
        placeholder="Description"
        onChange={(e) =>
          setForm({
            ...form,
            description: e.target.value,
          })
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Category"
        onChange={(e) =>
          setForm({
            ...form,
            category: e.target.value,
          })
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Location"
        onChange={(e) =>
          setForm({
            ...form,
            location: e.target.value,
          })
        }
      />

      <br />
      <br />

      <select
        onChange={(e) =>
          setForm({
            ...form,
            status: e.target.value,
          })
        }
      >
        <option value="Lost">
          Lost
        </option>

        <option value="Found">
          Found
        </option>
      </select>

      <br />
      <br />

      <input
        type="file"
        onChange={(e) =>
          setImage(e.target.files[0])
        }
      />

      <br />
      <br />

      <button onClick={addItem}>
        Submit Item
      </button>
    </div>
  );
}

export default AddItem;