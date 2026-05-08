import { useState } from "react";
import { createItem } from "../services/itemService";
import Alert from "../components/Alert";

const CreateItem = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
  });

  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.category ||
      !formData.author
    ) {
      setAlert({
        type: "error",
        message: "All fields are required",
      });

      return;
    }

    try {
      await createItem(formData);

      setAlert({
        type: "success",
        message: "Item created successfully",
      });

      setFormData({
        title: "",
        description: "",
        category: "",
        author: "",
      });
    } catch (error) {
      setAlert({
        type: "error",
        message: "Failed to create item",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-6">
        Create Item
      </h1>

      {alert && (
        <Alert type={alert.type} message={alert.message} />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Create Item
        </button>
      </form>
    </div>
  );
};

export default CreateItem;