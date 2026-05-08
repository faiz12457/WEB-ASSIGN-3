import { Link } from "react-router-dom";

const ItemCard = ({ item, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-xl font-bold mb-2">
        {item.title}
      </h2>

      <p className="text-gray-600 mb-3">
        {item.description}
      </p>

      <div className="mb-3">
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {item.category}
        </span>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        By {item.author}
      </p>

      <div className="flex gap-2 flex-wrap">
        <Link
          to={`/items/${item.id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          View
        </Link>

        <Link
          to={`/edit/${item.id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(item.id)}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ItemCard;