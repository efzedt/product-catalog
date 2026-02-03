import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./App.css";

const API_BASE_URL = "https://api.restful-api.dev";

const App = () => {
  // State untuk menyimpan data produk
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State untuk sorting dan filtering
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });
  const [filterText, setFilterText] = useState("");

  // State untuk product yang sedang diedit
  const [editingProduct, setEditingProduct] = useState(null);

  // Fetch semua produk saat komponen dimuat
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fungsi untuk mengambil semua produk
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/objects`);
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError(`Gagal mengambil data produk: ${err.message}`);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk menambah produk baru
  const addProduct = async (productData) => {
    try {
      setLoading(true);

      const response = await axios.post(`${API_BASE_URL}/objects`, productData);

      // Tambahkan produk baru ke state
      setProducts([...products, response.data]);
      setError(null);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = `Gagal menambahkan produk: ${err.message}`;
      setError(errorMsg);
      console.error("Error adding product:", err);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk mengupdate produk
  const updateProduct = async (productData) => {
    try {
      setLoading(true);

      const response = await axios.put(
        `${API_BASE_URL}/objects/${editingProduct.id}`,
        productData,
      );

      // Update state dengan data yang diperbarui
      setProducts(
        products.map((prod) =>
          prod.id === editingProduct.id ? response.data : prod,
        ),
      );

      setError(null);
      setEditingProduct(null);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = `Gagal memperbarui produk: ${err.message}`;
      setError(errorMsg);
      console.error("Error updating product:", err);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk menghapus produk
  const deleteProduct = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      return false;
    }

    try {
      setLoading(true);
      await axios.delete(`${API_BASE_URL}/objects/${id}`);

      // Hapus produk dari state
      setProducts(products.filter((prod) => prod.id !== id));

      // Jika produk yang dihapus sedang diedit, reset editingProduct
      if (editingProduct && editingProduct.id === id) {
        setEditingProduct(null);
      }

      setError(null);
      return true;
    } catch (err) {
      setError(`Gagal menghapus produk: ${err.message}`);
      console.error("Error deleting product:", err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk mengedit produk
  const editProduct = (product) => {
    setEditingProduct(product);
  };

  // Fungsi untuk membatalkan edit
  const cancelEdit = () => {
    setEditingProduct(null);
  };

  // Fungsi untuk sorting tabel
  const handleSort = (key) => {
    let direction = "ascending";

    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }

    setSortConfig({ key, direction });

    const sortedProducts = [...products].sort((a, b) => {
      // Ambil nilai untuk kolom yang diurutkan
      let aValue, bValue;

      if (key === "name") {
        aValue = a.name || "";
        bValue = b.name || "";
      } else if (key === "year") {
        aValue = a.data?.year || 0;
        bValue = b.data?.year || 0;
      } else if (key === "price") {
        aValue = a.data?.price || 0;
        bValue = b.data?.price || 0;
      } else if (key === "color") {
        aValue = a.data?.color || "";
        bValue = b.data?.color || "";
      } else {
        aValue = a[key] || "";
        bValue = b[key] || "";
      }

      // Bandingkan nilai
      if (direction === "ascending") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setProducts(sortedProducts);
  };

  // Fungsi untuk mendapatkan produk berdasarkan ID
  const getProductById = async (id) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/objects/${id}`);

      // Tampilkan modal dengan detail produk
      alert(`
        Detail Produk:
        ID: ${response.data.id}
        Nama: ${response.data.name}
        Tahun: ${response.data.data?.year || "Tidak ada"}
        Harga: ${response.data.data?.price || "Tidak ada"}
        Warna: ${response.data.data?.color || "Tidak ada"}
        Tanggal Dibuat: ${response.data.createdAt ? new Date(response.data.createdAt).toLocaleDateString() : "Tidak diketahui"}
        Tanggal Diperbarui: ${response.data.updatedAt ? new Date(response.data.updatedAt).toLocaleDateString() : "Tidak diketahui"}
      `);

      setError(null);
      return response.data;
    } catch (err) {
      const errorMsg = `Gagal mengambil detail produk: ${err.message}`;
      setError(errorMsg);
      console.error("Error fetching product by ID:", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk filtering data
  const filteredProducts = products.filter((product) => {
    if (!filterText) return true;

    const searchText = filterText.toLowerCase();
    return (
      (product.name && product.name.toLowerCase().includes(searchText)) ||
      (product.id && product.id.toLowerCase().includes(searchText)) ||
      (product.data?.color &&
        product.data.color.toLowerCase().includes(searchText)) ||
      (product.data?.year &&
        product.data.year.toString().includes(searchText)) ||
      (product.data?.price &&
        product.data.price.toString().includes(searchText))
    );
  });

  // Fungsi untuk mereset filter
  const resetFilter = () => {
    setFilterText("");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Product Management</h1>
      </header>

      <main className="app-main">
        <div className="app-content">
          {/* Komponen Form untuk menambah/mengedit produk */}
          <ProductForm
            addProduct={addProduct}
            updateProduct={updateProduct}
            editingProduct={editingProduct}
            cancelEdit={cancelEdit}
            loading={loading}
            error={error}
          />

          {/* Komponen Tabel untuk menampilkan daftar produk */}
          <ProductTable
            products={filteredProducts}
            allProductsCount={products.length}
            loading={loading}
            error={error}
            filterText={filterText}
            setFilterText={setFilterText}
            resetFilter={resetFilter}
            sortConfig={sortConfig}
            handleSort={handleSort}
            editProduct={editProduct}
            deleteProduct={deleteProduct}
            getProductById={getProductById}
            editingProduct={editingProduct}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
