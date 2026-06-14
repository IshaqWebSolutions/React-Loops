import College from "./College";

function Component1(){
  const CollegeData = [
    {
      name: "Islamia College",
      city: "Peshawar",
      website: "www.icp.edu.pk",
      student: [
        {
          name: "Ishaq",
          age: 20,
          email: "ishaq@gmail.com",
        }
      ]
    },
    {
      name: "Hadap College",
      city: "Peshawar",
      website: "www.hdp.edu.pk",
      student: [
        {
          name: "Ishaq",
          age: 20,
          email: "ishaq@gmail.com",
        }
      ]
    },
    {
      name: "Government College",
      city: "Peshawar",
      website: "www.gc.edu.pk",
      student: [
        {
          name: "Shahab",
          age: 20,
          email: "shahab@gmail.com",
        }
      ]
    },
    {
      name: "PEF College",
      city: "Peshawar",
      website: "www.pef.edu.pk",
      student: [
        {
          name: "Ishaq",
          age: 20,
          email: "ishaq@gmail.com",
        }
      ]
    },
  ]
  return(
    <div>
      <h3>Nested Loops in react</h3>
      {
        CollegeData.map((college,index)=>{
          return(
            <div key={index}>
              <College college={college} />
            </div>
          )
        })
      }
    </div>
  )
}

export default Component1;