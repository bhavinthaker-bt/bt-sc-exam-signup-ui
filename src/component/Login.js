import React from "react";
function Login(){
  return(
    <>
      <hr></hr>
      <center>
      <div className="card bt-body-content">
        <div className="container">
            <div className="margin-top margin-bottom">
              <label for="username">User name: </label>
              <input type="text" id="username" name="username"/><br></br>
              <label for="password">Password   : </label>
              <input type="password" id="passwor" name="password"/><br></br>
            </div>
            <button className="button">Login</button>
        </div>
      </div>
      </center>
      <hr></hr>
    </>
  )
}

export default Login;