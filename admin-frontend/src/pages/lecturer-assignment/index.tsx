import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { lecturerService, courseService } from "../../services/api"; // Assuming these services exist
import { Course, Lecturer } from "../../types/types";

// Define type for assignments
interface Assignments {
  [lecturerId: string]: Course[];
}

export default function LecturerAssignment() {
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);  // List of lecturers
  const [courses, setCourses] = useState<Course[]>([]);  // List of courses
  const [assignments, setAssignments] = useState<Assignments>({});  // Track assignments of lecturers
  const router = useRouter();

  useEffect(() => {
    // Fetch the lecturers and courses when the component mounts
    fetchLecturers();
    fetchCourses();
  }, []);

  // Fetch lecturers from the backend
  const fetchLecturers = async () => {
    try {
      const lecturersData = await lecturerService.getAllLecturers();  // Fetch lecturers from the backend
      setLecturers(lecturersData);

      // Initialize assignments with lecturers' courses directly
      const lecturerAssignments: Assignments = lecturersData.reduce((acc: Assignments, lecturer: Lecturer) => {
        acc[lecturer.lecturer_id] = lecturer.courses || [];  // Use the courses directly from the lecturer data
        return acc;
      }, {});

      setAssignments(lecturerAssignments);  // Set the assignments state

    } catch (error) {
      console.error("Error fetching lecturers:", error);
    }
  };

  // Fetch all courses from the backend
  const fetchCourses = async () => {
    try {
      const coursesData = await courseService.getAllCourses();  // Fetch all courses
      setCourses(coursesData);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  // Assign a course to a lecturer
  const assignCourse = async (lecturerId: string, courseId: string) => {
    try {
      // Call the API to assign the course
      await courseService.addLecturerToCourse(courseId, lecturerId);  // Assuming this method exists

      // Update assignments state
      setAssignments((prevAssignments) => {
        const updatedAssignments = { ...prevAssignments };
        const courseToAssign = courses.find(course => course.course_id === courseId);

        if (courseToAssign) {
          updatedAssignments[lecturerId] = [
            ...(updatedAssignments[lecturerId] || []),
            courseToAssign
          ];
        }

        return updatedAssignments;
      });
    } catch (error) {
      console.error("Error assigning course:", error);
    }
  };

  // Remove a course from a lecturer
  const removeCourse = async (lecturerId: string, courseId: string) => {
  try {
    // Call the API to remove the course
    await courseService.deleteLecturerFromCourse(lecturerId, courseId);  // Assuming this method exists

    // Update assignments state
    setAssignments((prevAssignments) => {
      const updatedAssignments = { ...prevAssignments };
      updatedAssignments[lecturerId] = updatedAssignments[lecturerId].filter(
        (course) => course.course_id !== courseId
      );
      return updatedAssignments;
    });
  } catch (error) {
    console.error("Error removing course:", error);
  }
};

  return (
    <div className="lecturer-assignment">
      <h2>Lecturer Course Assignment</h2>

      <div className="lecturer-list">
        <h3>Lecturers</h3>
        {lecturers.map((lecturer) => (
          <div key={lecturer.lecturer_id} className="lecturer-item">
            <h4>{lecturer.user.username}</h4>
            <div>
              <strong>Assigned Courses:</strong>
              <ul>
                {assignments[lecturer.lecturer_id]?.map((course: Course) => (
                  <li key={course.course_id}>
                    {course.name}
                    <button
                      onClick={() => removeCourse(lecturer.lecturer_id, course.course_id)}
                      style={{ marginLeft: "10px", color: "red" }}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div>
                <strong>Available Courses:</strong>
                <select
                  onChange={(e) => assignCourse(lecturer.lecturer_id.toString(), e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>Select a course</option>
                  {courses.map((course) => {
                    const isAlreadyAssigned = assignments[lecturer.lecturer_id]?.some(
                      (assigned: Course) => assigned.course_id === course.course_id
                    );
                    return (
                      <option
                        key={course.course_id}
                        value={course.course_id}
                        disabled={isAlreadyAssigned}
                      >
                        {course.name}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
