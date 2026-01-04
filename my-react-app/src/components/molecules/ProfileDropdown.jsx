export default function ProfileDropdown({ onLogout }) {
  return (
    <div className="absolute right-0 mt-2 w-36 bg-white shadow-md rounded-lg py-2">
      <button
        onClick={onLogout}
        className="w-full text-left px-4 py-2 hover:bg-gray-100"
      >
        Logout
      </button>
    </div>
  );
}
