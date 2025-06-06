import { useAuth } from "../contexts/AuthContext"
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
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
                            Delete
                        </div>
                    </div>
                </div>
                ))}

                <div>
                    <h3>
                        Add course
                    </h3>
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