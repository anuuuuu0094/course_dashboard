import { Heart } from "lucide-react";

import { motion } from "framer-motion";

function SaveButton({
  isSaved,
  onSave,
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.1 }}
      onClick={onSave}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/10 backdrop-blur-xl transition ${
        isSaved
          ? "bg-red-500"
          : "bg-black/40"
      }`}
    >
      <Heart
        className="text-white"
        size={18}
        fill={isSaved ? "white" : "transparent"}
      />
    </motion.button>
  );
}

export default SaveButton;