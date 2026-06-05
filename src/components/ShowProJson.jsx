import axios from "axios";
import { useEffect, useState } from "react";

export default function ConnectAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://firestore.googleapis.com/v1/projects/thaihoangthinh-c333b/databases/(default)/documents/produtcs")
      .then((res) => {
        // Firestore trả về mảng dữ liệu nằm trong thuộc tính `documents`
        setProducts(res.data.documents || []);
      })
      .catch((err) => {
        console.error("Lỗi:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center w-100">Đang tải...</p>;
  if (error) return <p className="text-center w-100 text-danger">Lỗi khi tải dữ liệu.</p>;

  return (
    <div className="container py-4">
      <div className="row g-3">
        {products.length > 0 ? (
          products.map((doc) => {
            // Ép kiểu dữ liệu từ cấu trúc đặc thù của Firestore REST API
            const item = doc.fields;
            const docId = doc.name.split("/").pop(); // Lấy ID của document (ví dụ: FdBnLJC4CNWy77WEbNDO)

            // Trích xuất an toàn các giá trị từ object fields của Firestore
            const ten = item.ten?.stringValue || "Chưa có tên";
            const hinh = item.hinh?.stringValue || "1.jpg";
            const gia = item.gia?.integerValue ? parseInt(item.gia.integerValue) : 0; 
            // Nếu trong Firestore bạn lưu 'gia' dạng số (number), Firestore REST API sẽ trả về 'integerValue' hoặc 'doubleValue'

            return (
              <div className="col-12 col-sm-6 col-md-4" key={docId}>
                <div className="card h-100 shadow-sm">
                  {/* Hãy chắc chắn rằng thư mục public của bạn có chứa ảnh này */}
                  <img src={`/img/${hinh}`} className="card-img-top img-fluid product-img sph" alt={ten} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{ten}</h5>
                    {/* Đổi chữ USD thành VND vì giá tiền trong ảnh của bạn đang để là 180.000 */}
                    <p className="text-danger fw-bold">{gia.toLocaleString()} VNĐ</p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center w-100">Không tìm thấy sản phẩm nào!</p>
        )}
      </div>
    </div>
  );
}