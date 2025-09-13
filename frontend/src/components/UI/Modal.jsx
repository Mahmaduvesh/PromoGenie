import { useEffect, useState } from "react";

export default function Modal({ open, onClose, children }) {
  const [show, setShow] = useState(open);

  // Animate open/close
  useEffect(() => {
    if (open) setShow(true);
  }, [open]);

  const handleClose = () => {
    setShow(false);
    setTimeout(() => onClose(), 300); // match animation duration
  };

  if (!open && !show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 sm:px-6 transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white dark:bg-slate-900 
          rounded-3xl shadow-2xl
          w-full max-w-lg sm:max-w-4xl md:max-w-5xl lg:max-w-6xl
          relative flex flex-col
          overflow-hidden
          transform transition-transform duration-300
          ${open ? "scale-100" : "scale-95"}
        `}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="
           absolute top-4 right-4 sm:top-5 sm:right-5 
          text-slate-700 hover:text-slate-900 
          dark:text-slate-300 dark:hover:text-white 
          text-xl sm:text-2xl
          z-50
          transition-colors duration-200
          "
          aria-label="Close Modal"
        >
          ✕
        </button>

        {/* Content Area */}
        <div className="p-6 sm:p-8 md:p-10 max-h-[90vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
