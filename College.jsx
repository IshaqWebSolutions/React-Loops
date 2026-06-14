import StudentData from "./Student";

function College({college}){
  return(
    <div style={{
      backgroundColor: "lightgrey",
      padding: "15px",
      margin: "10px",
      borderBottom: "2px solid black",
      borderRadius: "10px",
      marginTop: "10px",
    }}>
      <h4>Name: {college.name}</h4>
      <ul>
        <li>City: {college.city}</li>
        <li>Website: {college.website}</li>
      </ul>
      <ul>
        <StudentData student={college.student}/>
      </ul>
    </div>
  )
}

export default College;