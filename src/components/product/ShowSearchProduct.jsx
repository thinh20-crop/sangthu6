import listProduct from "../data/products.js";
import useSearch from "../hook/useSearch"; // Đường dẫn tương đối

export default function ShowSearchProduct() {
  // Lấy dữ liệu từ custom hook
  const { searchTerm, setSearchTerm, filteredData } = useSearch(listProduct);

  return (
    <div className="container mt-4">
      {/* 1. Ô tìm kiếm */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Nhập tên sản phẩm để tìm..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* 2. Hiển thị danh sách */}
      <div className="row">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div className="col-md-3 mb-4" key={item.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={`/img/${item.hinh}`}
                  className="card-img-top"
                  alt={item.ten}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{item.ten}</h5>
                  <p className="text-danger fw-bold">
                    {item.gia.toLocaleString()} VND
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center w-100">Không tìm thấy sản phẩm nào!</p>
        )}
      </div>
    </div>
  );
}