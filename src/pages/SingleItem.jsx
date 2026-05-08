import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSingleItem } from "../services/itemService";
import Loader from "../components/Loader";

const SingleItem = () => {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      const data = await getSingleItem(id);
      setItem(data);
      setLoading(false);
    };

    fetchItem();
  }, [id]);

  if (loading) return <Loader />;

  if (!item) {
    return <h2>Item not found</h2>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-4xl font-bold mb-4">
        {item.title}
      </h1>

      <p className="text-gray-700 mb-6">
        {item.description}
      </p>

      <div className="space-y-2">
        <p>
          <strong>Category:</strong> {item.category}
        </p>

        <p>
          <strong>Author:</strong> {item.author}
        </p>
      </div>
    </div>
  );
};

export default SingleItem;