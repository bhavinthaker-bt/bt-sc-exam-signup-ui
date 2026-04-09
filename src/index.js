import React,{Component} from 'react';
import ReactDOM from 'react-dom/client';
import Header from "./component/Header";
import Footer from "./component/Footer";
// import Login from "./component/Login";
import StudentInfo from './component/StudentInfo';
import studentDetails from '../src/data/db.json';

class App extends Component{
  // eslint-disable-next-line no-useless-constructor
  constructor() {
    super();
    this.state={
      studentinfo: studentDetails,
      filteredinfo: studentDetails
    }
  }

  filterStudents(userInput){
    let result = this.state.studentinfo.filter((item)=>{
      return item.name.toLowerCase().indexOf(userInput) > -1
      || item.email.toLowerCase().indexOf(userInput) > -1;
    });
    this.setState({filteredinfo:result});
  }
  render(){
    return (
      <div className="App">
        <Header studentSearch={(data)=> this.filterStudents(data)}></Header>
        {/* <Login></Login> */}
        <hr></hr>
        <StudentInfo studentList={this.state.filteredinfo}></StudentInfo>
        <Footer></Footer>
      </div>
    );
  }
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
