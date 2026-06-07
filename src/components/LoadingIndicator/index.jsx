import React from "react";
import styles from "./loading_spinner.module.css";

const SIZE_MAP = {
  sm: { spinner: 24, border: 3 },
  md: { spinner: 42, border: 4 },
  lg: { spinner: 64, border: 5 },
};

const LoadingSpinner = ({ text = "Loading...", size = "md", show = true }) => {
  if (!show) return null;

  const { spinner, border } = SIZE_MAP[size] ?? SIZE_MAP.md;

  return (
    <div className={styles["loading-overlay"]} role="status" aria-label={text}>
      <div
        className={styles["loading-spinner"]}
        style={{ width: spinner, height: spinner, borderWidth: border }}
      />
      {text && <p className={styles["loading-text"]}>{text}</p>}
    </div>
  );
};

export default LoadingSpinner;