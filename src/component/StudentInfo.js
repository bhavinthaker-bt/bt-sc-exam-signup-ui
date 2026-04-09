import React from "react";

const StudentInfo= (props)=>{
  const students = props.studentList.map((data)=>{
    return(<>
      <hr></hr>
      <center>
        <div className="card bt-body-content">
          <div className="container">
            <div className="margin-top margin-bottom">
            <div key={data.id}>
              <h3>Student Id: {data.id}</h3>
              <h3>Name: {data.name}</h3>
              <h3>email: {data.email}</h3>
              <h3>age: {data.age}</h3>
              <h3>isActive: {data.isActive}</h3>
            </div>
          </div>
        </div>
        </div>
      </center>
      <hr></hr>
      </>
    );
  })
  return(<div>
    {students}
  </div>)
}
export default StudentInfo;