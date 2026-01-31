const Dialog = ({ open, onClose, children }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div
        className="
          relative
          w-full
          max-w-2xl
          rounded-2xl
          p-8
          bg-black/90
          border
          border-[#0f3b33]
          shadow-[0_0_40px_rgba(41,207,141,0.15)]
        "
      >
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            text-gray-400
            hover:text-white
            transition
          "
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
};

export default Dialog;
