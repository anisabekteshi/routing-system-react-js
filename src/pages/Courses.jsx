import React, { useEffect, useState } from 'react'
import { getAllCourses } from '../services/coursesService';

function Courses() {
    const [courses,setCourses] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(()=>{
        getAllCourses()
        .then((data)=>{
            console.log(data);
            setCourses(data)
        })
        .catch(()=>{
            setError("could not fetch the courses")
        })
        .finally(() => {
            setLoading(false);
        })
    },[])

    if(loading){
        return(
            <div>Loading...</div>
        )
    }

    if(error){
        return(
            <div>
                {error}
            </div>
            
        )
    }

  return (
    <>
    {
        courses.map((course)=>(
            <div key={course.id}className="max-w-sm rounded overflow-hidden shadow-lg bg-white m-4">
 
  <div className="px-6 py-4">
    <div className="font-bold text-xl mb-2">{course.name}</div>
    <p className="text-gray-700 text-base">
      {course.desc}
    </p>
  </div>
  <div className="px-6 pt-4 pb-2">
    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2">Enroll</button>
  </div>
</div>

        ))
    }
    </>
  )
}

export default Courses