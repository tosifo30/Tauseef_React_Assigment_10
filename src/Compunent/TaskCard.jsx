const TaskCard = ({ title, description, priority, children }) => {
  return (
    <div className="bg-gray-100 p-3 rounded-lg shadow mb-3">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>

      <span className="text-xs bg-sky-600 text-white px-2 py-1 rounded">
        {priority}
      </span>

      <div className="text-xs text-gray-500 mt-1">
        {children}
      </div>
    </div>
  );
};

export default TaskCard;
