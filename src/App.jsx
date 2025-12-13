import { useState } from "react";
import axios from "axios";
function App() {
  const [tempProduct, setTempProduct] = useState({});
  const [products, setProducts] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [account, setAccount] = useState({
    username: "example@test.com",
    password: "example",
  });

  const handleInputChange = (e) => {
    // console.log(e.target.value);
    // console.log(e.target.name);
    const { value, name } = e.target;
    setAccount({
      ...account,
      [name]: value,
    });
    // console.log(account);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // console.log(account);
    //測試抓取環境變數
    // console.log(`VITE_BASE_URL=> ${import.meta.env.VITE_BASE_URL}`);
    // console.log(`VITE_API_PATH=> ${import.meta.env.VITE_API_PATH}`);
    axios
      .post(`${import.meta.env.VITE_BASE_URL}v2/admin/signin`, account)
      .then((res) => {
        const {token, expired} = res.data;
        //測試抓取 token expired
        // console.log(`token=> ${token}`);
        // console.log(`expired=> ${expired}`);
        //把 token 跟 expired 存到 cookie中
        document.cookie = `hexToken=${token}; expires=${new Date(expired)}`;
        setIsAuth(true);

        //請求前先帶上 token
        axios.defaults.headers.common['Authorization'] = token;
        //登入成功，呼叫商品列表API
        axios.get(`${import.meta.env.VITE_BASE_URL}v2/api/${import.meta.env.VITE_API_PATH}/admin/products`)
          .then((res)=>setProducts(res.data.products))
          .catch((error) => console.log(error));
      })
      .catch((error) => console.log(error));
  };

  const checkUserLogin=async ()=>{
    try{
      await axios.post(`${import.meta.env.VITE_BASE_URL}v2/api/user/check`);
      alert('使用者已登入')
    }catch{
      console.log(error)
    }
  }


  return (
    <>
      {isAuth ? (
        <div className="container py-5">
      <div className="row">
        <div className="col-6">
          <button onClick={checkUserLogin} class="btn btn-success m-3">檢查使用者是否登入</button>
          <h2>產品列表</h2>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">產品名稱</th>
                <th scope="col">原價</th>
                <th scope="col">售價</th>
                <th scope="col">是否啟用</th>
                <th scope="col">查看細節</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <th scope="row">{product.title}</th>
                  <td>{product.origin_price}</td>
                  <td>{product.price}</td>
                  <td>{product.is_enabled}</td>
                  <td>
                    <button
                      onClick={() => setTempProduct(product)}
                      className="btn btn-primary"
                      type="button"
                    >
                      查看細節
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-6">
          <h2>單一產品細節</h2>
          {tempProduct.title ? (
            <div className="card">
              <img
                src={tempProduct.imageUrl}
                className="card-img-top img-fluid"
                alt={tempProduct.title}
              />
              <div className="card-body">
                <h5 className="card-title">
                  {tempProduct.title}
                  <span className="badge text-bg-primary">
                    {tempProduct.category}
                  </span>
                </h5>
                <p className="card-text">商品描述：{tempProduct.description}</p>
                <p className="card-text">商品內容：{tempProduct.content}</p>
                <p className="card-text">
                  <del>{tempProduct.origin_price} 元</del> / {tempProduct.price}{" "}
                  元
                </p>
                <h5 className="card-title">更多圖片：</h5>
                {tempProduct.imagesUrl?.map((image) => (image && (<img key={image} src={image} className="img-fluid" />)))}
              </div>
            </div>
          ) : (
            <p>請選擇一個商品查看</p>
          )}
        </div>
      </div>
    </div>
      ) : (
        <div className="d-flex flex-column justify-content-center align-items-center vh-100">
          <h1 className="mb-5">請先登入</h1>
          <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
            <div className="form-floating mb-3">
              <input
                name="username"
                type="email"
                className="form-control"
                id="username"
                placeholder="name@example.com"
                value={account.username}
                onChange={handleInputChange}
              />
              <label htmlFor="username">Email address</label>
            </div>
            <div className="form-floating">
              <input
                name="password"
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
                value={account.password}
                onChange={handleInputChange}
              />
              <label htmlFor="password">Password</label>
            </div>
            <button className="btn btn-primary">登入</button>
          </form>
          <p className="mt-5 mb-3 text-muted">&copy; 2024~∞ - 六角學院</p>
        </div>
      )}
    </>
  );
}

export default App;
