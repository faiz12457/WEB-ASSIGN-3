import { useEffect, useState } from "react";
import {
  deleteItem,
  getItems,
} from "../services/itemService";

import ItemCard from "../components/ItemCard";
import Loader from "../components/Loader";

const ViewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const data = await getItems();
      setItems(data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {
      await deleteItem(id);

      setItems(items.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <Loader />;

  if (items.length === 0) {
    return (
      <h2 className="text-center text-2xl">
        No items found
      </h2>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        All Items
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ViewItems;