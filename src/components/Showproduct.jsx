import products from "./data/products";
import { Link } from "react-router-dom";
import AddToCart from "./AddToCard";

// ♦ Sản phẩm khuyến mãi
export default function ShowSPKM() {
  const km = products.filter(sp => sp.loai === "SPKM");

  return (
    <div className="container">
      <h2 className="my-3 ">Sản phẩm khuyến mãi</h2>
      <div className="row">
        {km.map(sp => (
          <div className="col-md-3" key={sp.id}>
            <div className="card text-center">
              <img
                className="card-img-top"
                src={`/img/${sp.hinh}`}
                alt={sp.ten}
              />
              <div className="card-body">
                <h4 className="card-title">{sp.ten}</h4>
                <p className="card-text">{sp.moTa}</p>
                <p className="card-text">{sp.gia}đ</p>
                <Link
                  to={`/detail/${sp.id}`}
                  className="btn btn-primary btn-sm px-4 mb-2"
                >
                  Xem Chi Tiết
                </Link>
                <AddToCart product={sp}>Thêm vào giỏ hàng</AddToCart>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}