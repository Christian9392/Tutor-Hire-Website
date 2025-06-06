import { useEffect, useState, FormEvent } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/router";
import { courseService } from "../../services/api";
import { Course } from "../../types/types";
import Link from "next/link";

export default function CourseManagement() {
  const { currentAdmin, isLoading } = useAuth(); 
  const router = useRouter();

  const [coursesBySem, setCoursesBySem] = useState<Course[]>([]);
  const [courseSemester, setCourseSemester] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!isLoading) { 
      if (!currentAdmin) {
        router.push("/");
      }
    }
  }, [currentAdmin, isLoading, router]);
  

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

  const handleDeleteCourse = async (course_id: string) => {
    if (confirm("Are you sure you want to delete this course? This action cannot be undone.")) { 
      try {
        await courseService.deleteCourse(course_id);
        setCoursesBySem(prevCourses => prevCourses.filter(course => course.course_id !== course_id));
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Failed to delete course"); 
      }
    }
  };

  if (isLoading) {
    return <div>Loading...</div>; 
  }

  if (!currentAdmin) {
    return null; 
  }

  return (
    <div>
      <h2>Manage Courses</h2>
      <select onChange={handleSemesterChange} value={courseSemester || ''}>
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
          <Link href={`/course-management/edit/${course.course_id}`}>Edit Course</Link>
        </div>
      ))}

      <div>
        <Link href="/course-management/create">Create Course</Link>
      </div>
    </div>
  );
}