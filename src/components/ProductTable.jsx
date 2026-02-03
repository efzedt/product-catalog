import React from "react";
import PropTypes from "prop-types";

const ProductTable = ({
  products,
  allProductsCount,
  loading,
  error,
  filterText,
  setFilterText,
  resetFilter,
  sortConfig,
  handleSort,
  editProduct,
  deleteProduct,
  getProductById,
  editingProduct,
}) => {
  // Fungsi untuk render icon sorting
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return "↕️";
    }

    return sortConfig.direction === "ascending" ? "⬆️" : "⬇️";
  };

  // Fungsi untuk menyalin ID ke clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        alert("ID berhasil disalin ke clipboard!");
      })
      .catch((err) => {
        console.error("Gagal menyalin teks: ", err);
      });
  };

  return (
    <section className="list-section">
      <div className="section-header">
        <div>
          <h2>📋 Daftar Produk</h2>
          <p className="section-subtitle">
            Total: {allProductsCount} produk | Ditampilkan: {products.length}{" "}
            produk
            {editingProduct && (
              <span className="editing-indicator">
                {" "}
                • Sedang diedit: {editingProduct.name}
              </span>
            )}
          </p>
        </div>

        <div className="table-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari produk..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              disabled={loading}
            />
            <span className="search-icon">🔍</span>
          </div>

          <button
            onClick={resetFilter}
            className="btn btn-clear"
            disabled={!filterText || loading}
          >
            🗑️ Hapus Filter
          </button>
        </div>
      </div>

      {error && (
        <div className="error-alert">
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Memuat data produk...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          {filterText ? (
            <>
              <p>
                ❌ Tidak ada produk yang sesuai dengan pencarian "{filterText}".
              </p>
              <button onClick={resetFilter} className="btn btn-primary">
                Tampilkan Semua Produk
              </button>
            </>
          ) : (
            <p>
              📭 Tidak ada data produk. Silakan tambah produk baru menggunakan
              form di atas.
            </p>
          )}
        </div>
      ) : (
        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort("id")}>
                  ID {renderSortIcon("id")}
                </th>
                <th className="sortable" onClick={() => handleSort("name")}>
                  Nama Produk {renderSortIcon("name")}
                </th>
                <th className="sortable" onClick={() => handleSort("year")}>
                  Tahun {renderSortIcon("year")}
                </th>
                <th className="sortable" onClick={() => handleSort("price")}>
                  Harga {renderSortIcon("price")}
                </th>
                <th className="sortable" onClick={() => handleSort("color")}>
                  Warna {renderSortIcon("color")}
                </th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className={
                    editingProduct && product.id === editingProduct.id
                      ? "editing-row"
                      : ""
                  }
                >
                  <td className="cell-id">
                    <span className="id-text" title={product.id}>
                      {product.id.substring(0, 8)}...
                    </span>
                    <button
                      onClick={() => copyToClipboard(product.id)}
                      className="btn-copy"
                      title="Salin ID"
                      disabled={loading}
                    >
                      📋
                    </button>
                  </td>
                  <td className="cell-name">
                    <strong>{product.name || "-"}</strong>
                    {editingProduct && product.id === editingProduct.id && (
                      <span className="edit-badge">Sedang Diedit</span>
                    )}
                  </td>
                  <td className="cell-year">
                    {product.data?.year ? (
                      <span className="year-badge">{product.data.year}</span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="cell-price">
                    {product.data?.price ? (
                      <div className="price-display">
                        <span className="currency">$</span>
                        <span className="price-value">
                          {parseFloat(product.data.price).toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="cell-color">
                    {product.data?.color ? (
                      <div className="color-display">
                        <span
                          className="color-dot"
                          style={{
                            backgroundColor: product.data.color.toLowerCase(),
                          }}
                          title={product.data.color}
                        ></span>
                        <span className="color-name">{product.data.color}</span>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="cell-actions">
                    <div className="action-buttons">
                      <button
                        onClick={() => editProduct(product)}
                        className="btn-action btn-edit"
                        title="Edit produk"
                        disabled={loading}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => getProductById(product.id)}
                        className="btn-action btn-details"
                        title="Lihat detail"
                        disabled={loading}
                      >
                        🔍 Detail
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="btn-action btn-delete"
                        title="Hapus produk"
                        disabled={loading}
                      >
                        🗑️ Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="6">
                  <div className="table-footer">
                    <div className="footer-info">
                      <span>
                        Menampilkan {products.length} dari {allProductsCount}{" "}
                        produk
                      </span>
                      {filterText && (
                        <span className="filter-notice">
                          {" "}
                          (difilter dengan: "{filterText}")
                        </span>
                      )}
                    </div>
                    <div className="footer-legend">
                      <span className="legend-item">
                        <span className="legend-color editing"></span>
                        <span>Sedang diedit</span>
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </section>
  );
};

ProductTable.propTypes = {
  products: PropTypes.array.isRequired,
  allProductsCount: PropTypes.number.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  filterText: PropTypes.string.isRequired,
  setFilterText: PropTypes.func.isRequired,
  resetFilter: PropTypes.func.isRequired,
  sortConfig: PropTypes.object.isRequired,
  handleSort: PropTypes.func.isRequired,
  editProduct: PropTypes.func.isRequired,
  deleteProduct: PropTypes.func.isRequired,
  getProductById: PropTypes.func.isRequired,
  editingProduct: PropTypes.object,
};

export default ProductTable;
