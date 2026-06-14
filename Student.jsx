

function StudentData({student}){
  return(
    <div>
      <h4>Student:</h4>
      {
        student.map((student,index)=>{
          return(
            <ul key={index}>
              <li>Name: {student.name}</li>
              <li>Age: {student.age}</li>
              <li>Email: {student.email}</li>
            </ul>
          )
        })
      }
    </div>
  )
}

export default StudentData;