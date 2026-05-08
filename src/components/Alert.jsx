const Alert = ({ type, message }) => {
  const styles =
    type === "success"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  return (
    <div className={`p-3 rounded mb-4 ${styles}`}>
      {message}
    </div>
  );
};

export default Alert;