function Login(){
  return(
    <>
      <center className="bt-body-content">
      <hr></hr>
       <label for="fname" className="bt-body-content">Enter your user name:</label>
       <input type="text" id="fname" name="fname"></input><br></br>
       <label for="fname"className="bt-body-content">Enter your password:</label>
       <input type="password" id="fname" name="fname"></input><br></br>
       <hr></hr>
      </center>
    </>
  )
}

export default Login;