import React, {Component} from "react";

class Header extends Component{
  // eslint-disable-next-line no-useless-constructor
  constructor(){
    super();
    this.state={
      keyword:''
    }
  }

  inputChange(event){
    this.setState({keyword:event.target.value});
    this.props.studentSearch(event.target.value);
  }

  render(){
    return(
      <header className="App-header">
       <center>Welcome to the exam app</center>
       <input type="text" id="search" name="search" onChange={this.inputChange.bind(this)}/>
       <p>{this.state.keyword}</p>
     </header>
    )
  }
  
}
export default Header;


// function Header(){
//   function inputChange(event){
//     console.log(event.target.value);
//   }
//   return(
//     
//   );
// }