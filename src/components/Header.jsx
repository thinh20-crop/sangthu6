import {Link} from "react-router-dom"


export default function Header() {
  return (
<div>
  <header>
    <div className="row frame-header">
      <div className="row">
        <div className="col-md-4 cch text-center">HOTLINE: 0903456781</div>
        <div className="col-md-4 cch text-center">LIÊN HỆ</div>
        <div className="col-md-4 cch text-center">
          <button className="btn btn-danger" type="button">
            <i className="fa-solid fa-cart-shopping" />
          </button>
        </div>
      </div>
    </div>
  </header>
  <div className="container">
    <div className="row">
      <nav className="navbar navbar-expand-sm navbar-dark bg-body">
        <div className="container-fluid">
          <a className="navbar-brand" href="javascript:void(0)">
            <img
              alt=""
              src="./IMAGES/logo dth.png"
              style={{
                width: "50px",
              }}
            />
          </a>
          <button
            className="navbar-toggler"
            data-bs-target="#mynavbar"
            data-bs-toggle="collapse"
            type="button">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mynavbar">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
               <Link  className="nav-link text-black" to="/Index">Trang Chủ</Link>
              </li>
              <li className="nav-item">
               <Link  className="nav-link text-black" to="/sanpham">Sản Phẩm</Link>
                
              </li>
              <li className="nav-item">
                <Link  className="nav-link text-black" to="/tintuc">Tin Tức</Link>
              </li>
              <li className="nav-item">
               <Link  className="nav-link text-black" to="/gioithieu">Giới Thiệu</Link>
              </li>
              <li className="nav-item">
                <Link  className="nav-link text-black" to="/giohang">Giỏ hàng</Link>
              </li>
              <li className="nav-item">
                <Link  className="nav-link text-black" to="/Index">THông Báo</Link> 
              </li>
              <li className="nav-item">
                <a className="nav-link text-black" href="javascript:void(0)">
                  Thanh Toán
                </a>
              </li>
            </ul>
            <form className="d-flex">
              <input
                className="form-control me-2"
                placeholder="Search"
                type="text"
              />
              <button className="btn btn-primary" type="button">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  </div>
</div>
  );
}
