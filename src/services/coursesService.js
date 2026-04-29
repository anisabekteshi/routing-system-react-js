const API_URL = "http://localhost:300/courses";

export const getAllCourses = () =>{
    return fetch(API_URL).then((response)=>{
    if (!response.ok){
        throw new Error("failed to fetch courses");
    }
    return response.json();
})
};

export const getCourseById = (courseId) =>{
    return fetch(`${API_URL}/${courseId}`).then((response)=>{
    if (!response.ok){
        throw new Error("failed to fetch the course");
    }
    return response.json();
 } )
}