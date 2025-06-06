import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../../../contexts/AuthContext";
import { courseService } from "../../../services/api";
import Link from "next/link";

export default function EditCourse() {
  const { currentAdmin, isLoading } = useAuth();
  const router = useRouter();
  const { id } = router.query;

  const [courseCode, setCourseCode] = useState<string>('');
  const [courseName, setCourseName] = useState<string>('');
  const [courseSemester, setCourseSemester] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!isLoading && !currentAdmin) {
      router.push("/"); 
    }
    fetchCourse();
    
  }, [currentAdmin, isLoading, id, router]);

  const fetchCourse = async () => {
    try {
        if (id && typeof id === 'string') {
            const currentCourse = await courseService.getCourse(id)
            setCourseCode(currentCourse.course_code);
            setCourseName(currentCourse.name);
            setCourseSemester(currentCourse.semester);
        }
    } catch (error) {
        console.error("Error fetching course:", error);
        alert("Failed to load course data.");
    }
  }

  const handleEditCourse = async (e: FormEvent) => {
    e.preventDefault();
    if (courseCode && courseName && courseSemester) {
      try {
        const updatedCourse = await courseService.updateCourse(id as string, {
          course_code: courseCode,
          name: courseName,
          semester: courseSemester,
        });
        console.log(updatedCourse);
        router.push("/course-management"); 
      } catch (error) {
        console.error("Error updating course:", error);
        alert("Failed to update course. Please try again.");
      }
    } else {
      alert("Please fill in all course details to update the course.");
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
    <div>
        <Link href="/course-management">Back</Link>
    </div>
      <h3>Edit Course</h3>
      <form onSubmit={handleEditCourse}>
        <div>
          <label>Course Code</label>
          <input
            name="courseCode"
            placeholder="Course Code"
            maxLength={50}
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Course Name</label>
          <input
            name="courseName"
            placeholder="Course Name"
            maxLength={50}
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Select Semester:</label>
          <select
            value={courseSemester || ''}
            onChange={(e) => setCourseSemester(parseInt(e.target.value))}
            name="courseSemester"
            required
          >
            <option value="">Select Semester</option>
            <option value="1">1</option>
            <option value="2">2</option>
          </select>
        </div>
        <button type="submit">Update Course</button>
      </form>
    </div>
  );
}
