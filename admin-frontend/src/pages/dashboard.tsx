import { useAuth } from "../contexts/AuthContext"
import { useRouter } from "next/router";
import { FormEvent, useEffect, useState } from "react";
import { Candidate, Course } from "../types/types";

import { candidateService, courseService } from "../services/api";

export default function Dashboard() {


    const { currentAdmin } = useAuth();
    const [allCandidates, setAllCandidates] =  useState<Candidate[]>([]);
    const [coursesBySem, setCoursesBySem] = useState<Course[]>([]);
    const router = useRouter();

    // Redirect user if they are not logged in 
    useEffect(() => {
        if (!currentAdmin) {
            router.push("/")
        }
    }, [currentAdmin])
    
    // Get all candidates upon mount
    useEffect(() => {
        fetchCandidates();
    }, [])

    // Get all candidates
    const fetchCandidates = async () => {
        try {
            const allCandidates = await candidateService.getCandidates();
            setAllCandidates(allCandidates)
        } catch (error) {
            console.log("error fetching all candidates")
        }
    }

    // Handle semester field change
    const handleSemesterChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
        if (!event.target.value) {
            setCoursesBySem([])
            return;
        }
        try {
            const courses = await courseService.getCoursesBySem(parseInt(event.target.value))

            courses ? setCoursesBySem(courses) : setCoursesBySem([]);
        } catch (error) {
            console.log("error fetching courses by semester")
        }
    };

    const [courseCode, setCourseCode] = useState<string>();
    const [courseName, setCourseName] = useState<string>();
    const [courseSemester, setCourseSemester] = useState<number>();

    async function handleCourseFormSubmit(e: FormEvent) {
        e.preventDefault();

        if (courseCode && courseName && courseSemester ) {
            const course = await courseService.createCourse({course_code: courseCode, name: courseName, semester: courseSemester});
            console.log(course);
        }
    }

    const handleDeleteCourse = async (course_id: string) => {
        
        if (window.confirm("Are you sure you want to delete this course?")) {
            try {
                await courseService.deleteCourse(course_id);

                setCoursesBySem(prevCourses =>
                prevCourses.filter(course => course.course_id !== course_id)
            );
            } catch (error) {
                console.error("Error deleting course:", error);
            }
        }
    }


    return (
        <div>
            
            <div>
                 {currentAdmin && <div>
                    <h2>Welcome {currentAdmin.user.username}</h2>
                    <a href="/">logout</a>
                </div>}
            </div>


            <div>
                <h2>Manage Courses</h2>
                <select onChange={handleSemesterChange}>
                    <option value ="">Semester</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                </select>

                {coursesBySem.map(course => (
                <div key={course.course_id}> 

                    <div>
                        Course code: {course.course_code}
                        <br/>
                        Name: {course.name}

                        <div>
                            Edit
                        </div>

                        <div>
                            <button onClick={() => handleDeleteCourse(course.course_id)}>Delete Course</button>
                        </div>
                    </div>
                </div>
                ))}

                <div>
                    <h3> Add course </h3>

                    <input
                        name="courseCode"
                        placeholder="course code"
                        maxLength={20}
                        value={courseCode}
                        onChange={((e) => setCourseCode(e.target.value))}/>
                        {/* {errors.username && (<p className="error">{errors.username}</p>)} */}

                    <input
                        name="courseName"
                        placeholder="course name"
                        maxLength={20}
                        value={courseName}
                        onChange={((e) => setCourseName(e.target.value))}/>
                        {/* {errors.email && (<p className="error">{errors.email}</p>)} */}


                        <div>
                            select semester
                            <select value={courseSemester} onChange={((e) => setCourseSemester(parseInt(e.target.value)))} name="courseSemester">
                                <option value ="">Semester</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                            </select>
                            {/* {errors.roleType && <p className="error">{errors.roleType}</p>} */}
                        </div>

                    <button onClick={handleCourseFormSubmit}>Create</button>
                </div>
            </div>


            <div>
                <h2>Manage Candidate Logins</h2>
                All candidates of the TeachTeam System
                {allCandidates.map(candidate => (
                <div key={candidate.candidate_id}> 
                    {candidate.user.username}
                </div>
                ))}
            </div>
        </div>
    )
}