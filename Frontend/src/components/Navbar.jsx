export default function Navbar({ onLogout }) {
  return (
    <header className="bg-white border-b border-gray-300 shadow-sm">
      <div className="max-w-4xl mx-auto flex items-center justify-between py-3 px-5">

        {/* Left side */}
        <div className="flex flex-col leading-tight">
          <h1 className="text-lg font-semibold text-gray-900">Task Manager</h1>
          <p className="text-xs text-gray-500">Simple & Organized</p>
        </div>

        {/* Right side */}
        <button
          onClick={onLogout}
          className="px-4 py-1.5 border border-black rounded-md text-sm font-medium text-black hover:bg-black hover:text-white transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
