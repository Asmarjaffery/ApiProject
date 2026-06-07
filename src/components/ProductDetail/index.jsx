import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import styles from "./product_detail.module.css";

const getStars = (rate = 0) => {
  const full = Math.round(rate);
  return "★".repeat(full) + "☆".repeat(5 - full);
};

const ProductDetail = ({ productId, onBack }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImg, setActiveImg] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setProduct(null);

    fetch(`https://dummyjson.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setActiveImg(data.thumbnail);
        setLoading(false);
      })
      .catch(() => {
        setError("Product load nahi hua");
        setLoading(false);
      });
  }, [productId]);

  if (loading) return <div className={styles["detail-loading"]}>⏳ Loading...</div>;
  if (error) return <div className={styles["detail-error"]}>{error}</div>;

  const allImages = [product.thumbnail, ...(product.images || [])];
  const uniqueImages = [...new Set(allImages)];

  return (
    <>
      <button className={styles["back-btn"]} onClick={onBack}>← Back</button>

      <div className={styles["detail-card"]}>
        <div>
          <div className={styles["detail-img-wrap"]}>
            <img src={activeImg} alt={product.title} />
          </div>
          <div className={styles["thumbnails"]}>
            {uniqueImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumb-${index}`}
                onClick={() => setActiveImg(img)}
                className={`${styles["thumb"]} ${activeImg === img ? styles["thumb-active"] : ""}`}
              />
            ))}
          </div>
        </div>

        <div className={styles["detail-info"]}>
          <span className={styles["detail-category"]}>{product.category}</span>
          <h2 className={styles["detail-title"]}>{product.title}</h2>
          <p className={styles["detail-price"]}>${product.price}</p>

          <div className={styles["detail-rating"]}>
            <span className={styles["detail-stars"]}>{getStars(product.rating)}</span>
            <span>{product.rating} ({product.stock} in stock)</span>
          </div>

          <p className={styles["detail-desc"]}>{product.description}</p>

          <div className={styles["detail-actions"]}>
            <button
              className="bg-transparent hover:bg-green-50 text-green-600 font-semibold py-2.5 px-6 rounded-lg border border-green-400 transition-all duration-300 text-sm"
              onClick={() => toast.success(`"${product.title}" added to cart successfully!`)}
            >
              Buy Now
            </button>
            <button
              className="bg-transparent hover:bg-blue-50 text-blue-600 font-semibold py-2.5 px-6 rounded-lg border border-blue-400 transition-all duration-300 text-sm"
              onClick={() => toast(`"${product.title}" added to wishlist!`, { icon: "💙" })}
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;