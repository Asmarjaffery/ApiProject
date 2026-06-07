import { useState } from "react";
import styles from "./edit_page.module.css";

function EditPage({ product, onSave, onCancel }) {
    const [title, setTitle] = useState(product.title);
    const [price, setPrice] = useState(product.price);
    const [desc, setDesc] = useState(product.description);

    const allImages = [product.thumbnail, ...(product.images || [])];
    const uniqueImages = [...new Set(allImages)];
    const [activeImg, setActiveImg] = useState(product.thumbnail);

    return (
        <div>
            <button className={styles["back-btn"]} onClick={onCancel}>← Back</button>

            <div className={styles["edit-card"]}>

                {/* Left — Image + Thumbnails */}
                <div>
                    <div className={styles["edit-img-wrap"]}>
                        <img src={activeImg} alt={product.title} />
                    </div>

                    {/* Thumbnails */}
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

                {/* Right — Form */}
                <div className={styles["edit-form"]}>
                    <h2 className={styles["edit-heading"]}>Edit Product</h2>

                    <label className={styles["edit-label"]}>Title</label>
                    <input
                        className={styles["edit-input"]}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <label className={styles["edit-label"]}>Price</label>
                    <input
                        className={styles["edit-input"]}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <label className={styles["edit-label"]}>Description</label>
                    <textarea
                        className={styles["edit-input"]}
                        value={desc}
                        rows={4}
                        onChange={(e) => setDesc(e.target.value)}
                    />

                    <div className={styles["edit-actions"]}>
                        <button
                            className="bg-transparent hover:bg-green-50 text-green-600 font-semibold py-2.5 px-6 rounded-lg border border-green-400 transition-all duration-300 text-sm"
                            onClick={() => onSave({ ...product, title, price, description: desc })}
                        >
                            Save
                        </button>
                        <button
                            className="bg-transparent hover:bg-red-50 text-red-500 font-semibold py-2.5 px-6 rounded-lg border border-red-400 transition-all duration-300 text-sm"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditPage;