import { useState } from "react";

function App() {
  //設定一個accout 存放登入表單資料
  const [accout,setAccout]=useState({
    username: "aa771117@gmail.com",
    password: "Aa0492986970"
  })
  const handleInputLogin=(()=>{
    console.log(accout);
  })
  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h1 className="mb-5">請先登入</h1>
        <form className="d-flex flex-column gap-3">
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="username"
              placeholder="name@example.com"
              value={accout.username}
              onChange={handleInputLogin}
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
              onChange={handleInputLogin}
            />
            <label htmlFor="password">Password</label>
          </div>
          <button className="btn btn-primary">登入</button>
        </form>
        <p className="mt-5 mb-3 text-muted">&copy; 2024~∞ - 六角學院</p>
      </div>
    </>
  );
}

export default App;
