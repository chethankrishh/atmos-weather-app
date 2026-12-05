import { motion } from "framer-motion";

export default function ErrorMessage({ message, dismissAfter = 5000 }) {
  return (
    <motion.div
      className="error-card"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        background: "rgba(255, 80, 80, 0.15)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 100, 100, 0.3)",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      <motion.span
        animate={{ rotate: [0, -10, 10, -5, 0] }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ fontSize: "28px", flexShrink: 0 }}
      >
        🌩️
      </motion.span>
      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 600, fontSize: "15px" }}>
          Oops, something went wrong
        </p>
        <p
          style={{
            fontSize: "13px",
            opacity: 0.7,
            marginTop: "4px",
            textTransform: "capitalize",
          }}
        >
          {message}
        </p>
      </div>

      {/* Countdown bar */}
      <motion.div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "3px",
          background: "rgba(255, 120, 120, 0.7)",
          width: "100%",
          transformOrigin: "left",
        }}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: dismissAfter / 1000, ease: "linear" }}
      />
    </motion.div>
  );
}
