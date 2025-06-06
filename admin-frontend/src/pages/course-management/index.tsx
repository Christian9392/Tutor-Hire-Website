import { useEffect, useState, FormEvent } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/router";
import { courseService } from "../../services/api";
import { Course } from "../../types/types";

export default function CourseManagement() {
    const { currentAdmin, isLoading } = useAuth(); 
    const router = useRouter();

    const [coursesBySem, setCoursesBySem] = useState<Course[]>([]);
    const [courseCode, setCourseCode] = useState<string>(''); 
    const [courseName, setCourseName] = useState<string>(''); 
    const [courseSemester, setCourseSemester] = useState<number | undefined>(undefined);

    // Redirect if not authenticated or still loading
    useEffect(() => {
        if (!isLoading) { 
            if (!currentAdmin) {
                router.push("/");
            }
        }
    }, [currentAdmin, isLoading, router]); 

    // Handle semester dropdown change
    const handleSemesterChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
        const sem = event.target.value;
        if (!sem) {
            setCoursesBySem([]);
            setCourseSemester(undefined); 
            return;
        }
        try {
            const courses = await courseService.getCoursesBySem(parseInt(sem));
            setCoursesBySem(courses || []);
            setCourseSemester(parseInt(sem)); 
        } catch (error) {
            console.error("Error fetching courses by semester:", error);
            setCoursesBySem([]);
        }
    };

    // Handle course creation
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

                // Refresh list after adding
                if (courseSemester) { 
                    const updatedCourses = await courseService.getCoursesBySem(courseSemester);
                    setCoursesBySem(updatedCourses || []);
                }
                setCourseCode(''); 
                setCourseName(''); 

            } catch (error) {
                console.error("Error creating course:", error);
                alert("Failed to create course. Please try again.");
            }
        } else {
            alert("Please fill in all course details to create a course.");
        }
    }

    // Handle course deletion
    const handleDeleteCourse = async (course_id: string) => {
        if (confirm("Are you sure you want to delete this course? This action cannot be undone.")) { 
            try {
                await courseService.deleteCourse(course_id);
                setCoursesBySem(prevCourses => prevCourses.filter(course => course.course_id !== course_id));
            } catch (error) {
                console.error("Error deleting course:", error);
                alert("Failed to delete course. Please try again."); 
            }
        }
    };

    if (isLoading) {
        return <div>Loading authentication status...</div>; 
    }

    if (!currentAdmin) {
        return null; 
    }

    return (
        <div>
            <h2>Manage Courses</h2>
            <select onChange={handleSemesterChange} value={courseSemester || ''}> {/* Set value for controlled component */}
                <option value="">Select Semester</option>
                <option value="1">1</option>
                <option value="2">2</option>
            </select>

            {coursesBySem.map(course => (
                <div key={course.course_id}>
                    <p>
                        <strong>Course code:</strong> {course.course_code}<br />
                        <strong>Name:</strong> {course.name}
                    </p>
                    <button onClick={() => handleDeleteCourse(course.course_id)}>Delete Course</button>
                </div>
            ))}

            <div>
                <h3>Add New Course</h3>
                <input
                    name="courseCode"
                    placeholder="Course Code"
                    maxLength={20}
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    required 
                />
                <input
                    name="courseName"
                    placeholder="Course Name"
                    maxLength={20}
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
        </div>
    );
}