import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

const ProductForm = ({
  addProduct,
  updateProduct,
  editingProduct,
  cancelEdit,
  loading,
  error,
}) => {
  // State untuk form input
  const [formData, setFormData] = useState({
    name: "",
    data: {
      year: "",
      price: "",
      color: "",
    },
  });

  const [localError, setLocalError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Update form ketika editingProduct berubah
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || "",
        data: {
          year: editingProduct.data?.year || "",
          price: editingProduct.data?.price || "",
          color: editingProduct.data?.color || "",
        },
      });
    } else {
      // Reset form jika tidak dalam mode edit
      setFormData({
        name: "",
        data: {
          year: "",
          price: "",
          color: "",
        },
      });
    }
  }, [editingProduct]);

  // Fungsi untuk mengubah nilai input form
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("data.")) {
      const dataField = name.split(".")[1];
      setFormData({
        ...formData,
        data: {
          ...formData.data,
          [dataField]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Fungsi untuk menangani submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setSuccessMessage("");

    // Validasi input
    if (!formData.name.trim()) {
      setLocalError("Nama produk tidak boleh kosong");
      return;
    }

    // Siapkan data untuk dikirim
    const productToSend = {
      name: formData.name.trim(),
      data: {
        year: formData.data.year || null,
        price: formData.data.price || null,
        color: formData.data.color || null,
      },
    };

    let result;
    if (editingProduct) {
      // Mode edit: Update produk yang sudah ada
      result = await updateProduct(productToSend);
      if (result.success) {
        setSuccessMessage("Produk berhasil diperbarui!");
      }
    } else {
      // Mode tambah: Tambah produk baru
      result = await addProduct(productToSend);
      if (result.success) {
        setSuccessMessage("Produk berhasil ditambahkan!");
        // Reset form setelah berhasil menambah
        setFormData({
          name: "",
          data: {
            year: "",
            price: "",
            color: "",
          },
        });
      }
    }

    if (!result.success) {
      setLocalError(result.error);
    }

    // Hapus pesan sukses setelah 3 detik
    if (result.success) {
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    }
  };

  // Fungsi untuk mereset form
  const handleReset = () => {
    setFormData({
      name: "",
      data: {
        year: "",
        price: "",
        color: "",
      },
    });
    setLocalError("");
    setSuccessMessage("");
    if (editingProduct) {
      cancelEdit();
    }
  };

  return (
    <section className="form-section">
      <h2>{editingProduct ? "✏️ Edit Produk" : "➕ Tambah Produk Baru"}</h2>

      {successMessage && (
        <div className="success-alert">
          <strong>✅ Sukses:</strong> {successMessage}
        </div>
      )}

      {(error || localError) && (
        <div className="error-alert">
          <strong>❌ Error:</strong> {localError || error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">
              Nama Produk: <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Contoh: iPhone 15 Pro"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="year">Tahun Produksi:</label>
            <input
              type="number"
              id="year"
              name="data.year"
              value={formData.data.year}
              onChange={handleInputChange}
              placeholder="Contoh: 2023"
              min="1900"
              max="2099"
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Harga ($):</label>
            <input
              type="number"
              id="price"
              name="data.price"
              value={formData.data.price}
              onChange={handleInputChange}
              placeholder="Contoh: 999.99"
              step="0.01"
              min="0"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="color">Warna:</label>
            <input
              type="text"
              id="color"
              name="data.color"
              value={formData.data.color}
              onChange={handleInputChange}
              placeholder="Contoh: Titanium Black"
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-note">
          <small>
            <span className="required">*</span>field wajib diisi
          </small>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-mini"></span> Memproses...
              </>
            ) : editingProduct ? (
              "✅ Perbarui Produk"
            ) : (
              "💾 Simpan Produk"
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
            disabled={loading}
          >
            {editingProduct ? "❌ Batal Edit" : "🔄 Reset Form"}
          </button>

          {editingProduct && (
            <div className="edit-notice">
              <small>
                Sedang mengedit: <strong>{editingProduct.name}</strong>
              </small>
            </div>
          )}
        </div>
      </form>
    </section>
  );
};

ProductForm.propTypes = {
  addProduct: PropTypes.func.isRequired,
  updateProduct: PropTypes.func.isRequired,
  editingProduct: PropTypes.object,
  cancelEdit: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
};

export default ProductForm;
