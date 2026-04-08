import React, {Component} from "react";
import Header from "./Header";
import Footer from "./Footer";
import Login from "./Login";

class App extends Component{
  // eslint-disable-next-line no-useless-constructor
  constructor() {
    super();
  }
  render(){
    return (
      <div className="App">
        <Header></Header>
        <Login></Login>
        <Footer></Footer>
      </div>
    );
  }
}
export default App;
