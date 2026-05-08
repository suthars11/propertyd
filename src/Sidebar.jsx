import React from "react";

const Sidebar = ({ open, setOpen }) => {
  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-5 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h2 className="text-xl mb-4">Sidebar</h2>
        <ul className="space-y-3">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">About</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>

        {/* Close Button */}
        <button
          className="mt-6 bg-red-500 px-3 py-1 rounded"
          onClick={() => setOpen(false)}
        >
          Close
        </button>
      </div>

      {/* Overlay */}
      {/* {open && (
        <div
          className="fixed inset-0 bg-black/50"
          onClick={() => setOpen(false)}
        ></div>
      )} */}
    </>
  );
};

export default Sidebar;