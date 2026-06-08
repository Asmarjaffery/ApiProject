import { useState, useEffect } from "react";
import EditPage from "./components/EditPage";
import ProductDetail from "./components/ProductDetail";
import ProductCard from "./components/ProductCard";
import LoadingSpinner from "./components/LoadingIndicator";
import Pagination from "./components/Pagination";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from 'react-hot-toast';
import SearchFilter from "./components/Search/SearchFilter";

const ITEMS_PER_PAGE = 12;

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (id) => {
    const product = products.find((p) => p.id === id);
    setEditProduct(product);
  };

  const handleSave = (updatedProduct) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setEditProduct(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCategory === "all" || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <>
      <Toaster position="bottom-center" />
      <div className="app-wrapper">
        <div className="container">

          <div className="title-filter-row">
            <h1 className="page-title">Products</h1>
            {!loading && !editProduct && !selectedId && (
              <SearchFilter
                categories={categories}
                onSearch={(val) => { setSearchTerm(val); setCurrentPage(1); }}
                onFilter={(val) => { setSelectedCategory(val); setCurrentPage(1); }}
              />
            )}
          </div>

          {editProduct ? (
            <EditPage
              product={editProduct}
              onSave={handleSave}
              onCancel={() => setEditProduct(null)}
            />
          ) : selectedId ? (
            <ProductDetail
              productId={selectedId}
              onBack={() => setSelectedId(null)}
              onEdit={(id) => {
                setSelectedId(null);
                handleEdit(id);
              }}
              onDelete={(id) => {
                handleDelete(id);
                setSelectedId(null);
              }}
            />
          ) : (
            <>
              <LoadingSpinner show={loading} text="Fetching products..." />
              {!loading && (
                <>
                  <div className="product-grid">
                    {currentProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onView={(id) => setSelectedId(id)}
                        onDelete={(id) => handleDelete(id)}
                        onEdit={(id) => handleEdit(id)}
                      />
                    ))}
                  </div>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </>
          )}

        </div>
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;