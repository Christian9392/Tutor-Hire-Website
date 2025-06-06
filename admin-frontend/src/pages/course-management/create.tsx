import { useState, FormEvent, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/router";
import { courseService } from "../../services/api";
import Link from "next/link";

export default function Create() {
    const { currentAdmin, isLoading } = useAuth();
    const router = useRouter();

    const [courseCode, setCourseCode] = useState<string>(''); 
    const [courseName, setCourseName] = useState<string>(''); 
    const [courseSemester, setCourseSemester] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (!isLoading && !currentAdmin) {
            router.push("/");
        }
    }, [currentAdmin, isLoading, router]);

    async function handleCourseFormSubmit(e: FormEvent) {
        e.preventDefault();
        if (courseCode && courseName && courseSemester) {
            try {
                const newCourse = await courseService.createCourse({
                    course_code: courseCode,
                    name: courseName,
                    semester: courseSemester,
                });
                console.log(newCourse);
                router.push("/course-management");
            } catch (error) {
                console.error("Error creating course:", error);
                alert("Failed to create course. Please try again.");
            }
        } else {
            alert("Please fill in all course details to create a course.");
        }
    }

    if (isLoading) {
        return <div>Loading authentication status...</div>;
    }

    if (!currentAdmin) {
        return null;
    }

    return (
        <div>
            <div>
                <Link href="/course-management">Back</Link>
            </div>
            <h3>Add New Course</h3>
            <input
                name="courseCode"
                placeholder="Course Code"
                maxLength={50}
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                required 
            />
            <input
                name="courseName"
                placeholder="Course Name"
                maxLength={50}
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                required
            />
            <div>
                <label>Select Semester:</label>
                <select
                    value={courseSemester || ''} 
                    onChange={(e) => setCourseSemester(parseInt(e.target.value))}
                    name="courseSemester"
                    required 
                >
                    <option value="">Semester</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                </select>
            </div>
            <button onClick={handleCourseFormSubmit}>Create Course</button>
        </div>
    );
}
