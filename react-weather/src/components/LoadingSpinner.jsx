import { motion } from "framer-motion";

export default function LoadingSpinner({ textColor = "#ffffff" }) {
  return (
    <motion.div
      className="spinner-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ color: textColor }}
    >
      <div className="spinner-ring-wrap">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="spinner-ring"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.2 + i * 0.3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              inset: `${i * 10}px`,
              borderTopColor: textColor,
              opacity: 1 - i * 0.25,
            }}
          />
        ))}
      </div>

      <motion.p
        className="spinner-text"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        Loading...
      </motion.p>
    </motion.div>
  );
}
