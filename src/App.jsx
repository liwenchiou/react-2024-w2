import { useState } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function App() {
  //設定一個accout 存放登入表單資料
  const [accout, setAccout] = useState({
    username: "aa771117@gmail.com",
    password: "Aa0492986970",
  });
  //設定一個值判斷登入狀態
  const [isAuth, setIsAuth] = useState(false);

  //建立商品需要使用的 useState
  const [tempProduct, setTempProduct] = useState({});
  const [products, setProducts] = useState([]);


  //將輸入值取出
  const handleInputChange = (e) => {
    //使用解構賦值 將值取出來
    const { name, value } = e.target;
    console.log(e.target.name);
    console.log(e.target.value);

    //將值塞到accout中
    setAccout({
      ...accout,
      [name]: value,
    });
  };

  //執行登入
  const handleLogin = async (e) => {
    //取消 form 預設事件
    e.preventDefault();
    //將值送到API去執行登入驗證
    // axios
    //   .post(`${BASE_URL}v2/admin/signin`, accout)
    //   .then((res) => {
    //     alert(res.data.message);
    //     //把token 存到 cookie
    //     const {token, expired} = res.data;
    //     document.cookie = `hexToken=${token}; expires=${new Date(expired)}`;

    //     //請求前帶上token
    //     axios.defaults.headers.common['Authorization'] = token;

    //     //取得商品列表
    //     axios.get(`${BASE_URL}v2/api/${API_PATH}/admin/products`)
    //     .then((res) => {
    //       console.log(res.data.products)
    //       setProducts(res.data.products);
    //     })
    //     .catch((error) => {
    //       console.log(error)
    //       // alert(error.response.data.message);
    //     });
    //     setIsAuth(true);
    //   })
    //   .catch((error) => {
    //     // alert(error.response.data.message);
    //   });

      //  改寫 async await
      try{
        const res=await axios.post(`${BASE_URL}v2/admin/signin`, accout);
        alert(res.data.message);
        //把token 存到 cookie
        const {token, expired} = res.data;
        document.cookie = `hexToken=${token}; expires=${new Date(expired)}`;

        //請求前帶上token
        axios.defaults.headers.common['Authorization'] = token;

        //取得商品列表
        try{
          const res2=await axios.get(`${BASE_URL}v2/api/${API_PATH}/admin/products`);
          setProducts(res2.data.products);
        }catch{
          console.log(error)
        }
      }catch{
        alert(error.response.data.message);
      }
      setIsAuth(true);
  };

  const handleCheckLogin=(async ()=>{
    //檢查登入
    // axios.post(`${BASE_URL}v2/api/user/check`)
    //   .then((res)=>alert('使用者已登入'))
    //   .catch((error) => console.log(error));

    //  改寫 async await
    try{
      await axios.post(`${BASE_URL}v2/api/user/check`);
      alert('使用者已登入');
    }catch{
      console.log(error)
    }
  })
  return (
    <>
      {isAuth ? (
        <div className="container py-5">
          <div className="row">
            <div className="col-6">
              <button onClick={handleCheckLogin} className="btn btn-primary mb-3">檢查登入狀態</button>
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
                    <p className="card-text">
                      商品描述：{tempProduct.description}
                    </p>
                    <p className="card-text">商品內容：{tempProduct.content}</p>
                    <p className="card-text">
                      <del>{tempProduct.origin_price} 元</del> /{" "}
                      {tempProduct.price} 元
                    </p>
                    <h5 className="card-title">更多圖片：</h5>
                    {tempProduct.imagesUrl?.map(
                      (image) =>
                        image && (
                          <img key={image} src={image} className="img-fluid" />
                        )
                    )}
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
                type="email"
                className="form-control"
                id="username"
                placeholder="name@example.com"
                value={accout.username}
                name="username"
                onChange={handleInputChange}
              />
              <label htmlFor="username">Email address</label>
            </div>
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
                value={accout.password}
                name="password"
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
