export default function TaskCard({ task, onDelete, onToggle, onUpdate }) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
      
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-gray-900 break-words">
            {task.title}
          </h3>
          <p className="text-xs text-gray-700 break-words">
            {task.description}
          </p>
        </div>

        <span
          className={`px-2 py-1 text-[10px] rounded-md font-medium border ${
            task.completed
              ? "bg-gray-200 text-gray-800 border-gray-300"
              : "bg-white text-gray-600 border-gray-300"
          }`}
        >
          {task.completed ? "Done" : "Pending"}
        </span>
      </div>

      {/* Buttons — compact, black & white */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onToggle(task.id)}
          className="flex-1 py-1 text-[11px] rounded-md border border-black text-black hover:bg-black hover:text-white transition"
        >
          Toggle
        </button>

        <button
          onClick={() => {
            const newDesc = prompt("Update description:", task.description);
            if (newDesc) onUpdate(task.id, newDesc);
          }}
          className="flex-1 py-1 text-[11px] rounded-md border border-gray-700 text-gray-800 hover:bg-gray-800 hover:text-white transition"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 py-1 text-[11px] rounded-md border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
