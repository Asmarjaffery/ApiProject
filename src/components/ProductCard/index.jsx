import React, { useState } from "react";
import styles from "./product_card.module.css";

const getStars = (rate = 0) => {
  const full = Math.round(rate);
  return "★".repeat(full) + "☆".repeat(5 - full);
};

const ProductCard = ({ product, onView, onDelete, onEdit }) => {
  const allImages = [product.thumbnail, ...(product.images || [])];
  const uniqueImages = [...new Set(allImages)];
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className={styles.card}>
      <div className={styles["card-img-wrap"]}>
        <img
          src={uniqueImages[currentIndex]}
          alt={product.title}
          onError={(e) => {
            e.target.src = "https://placehold.co/300x200?text=No+Image";
          }}
        />

        {uniqueImages.length > 1 && (
          <>
            <button
              className={styles["slider-btn-left"]}
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? uniqueImages.length - 1 : prev - 1))}
            >
              ‹
            </button>
            <button
              className={styles["slider-btn-right"]}
              onClick={() => setCurrentIndex((prev) => (prev === uniqueImages.length - 1 ? 0 : prev + 1))}
            >
              ›
            </button>
            <div className={styles["slider-dots"]}>
              {uniqueImages.map((_, i) => (
                <span
                  key={i}
                  className={`${styles["dot"]} ${i === currentIndex ? styles["dot-active"] : ""}`}
                  onClick={() => setCurrentIndex(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className={styles["card-body"]}>
        <h3 className={styles["card-title"]}>{product.title}</h3>
        <p className={styles["card-price"]}>${product.price}</p>
        <div className={styles["card-rating"]}>
          <span className={styles["card-stars"]}>{getStars(product.rating)}</span>
          <span className={styles["card-rating-text"]}>{product.rating} ({product.stock} in stock)</span>
        </div>
      </div>

      <div className={styles["card-actions"]}>
        <div className="flex gap-2 justify-center items-center">
          <button
            className="w-16 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-1.5 rounded-lg border border-blue-200 transition-all duration-300 text-xs text-center"
            onClick={() => onView(product.id)}
          >
            View
          </button>
          <button
            className="w-16 bg-green-50 hover:bg-green-100 text-green-600 font-medium py-1.5 rounded-lg border border-green-200 transition-all duration-300 text-xs text-center"
            onClick={() => onEdit(product.id)}
          >
            Edit
          </button>
          <button
            className="w-16 bg-red-50 hover:bg-red-100 text-red-500 font-medium py-1.5 rounded-lg border border-red-200 transition-all duration-300 text-xs text-center"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;