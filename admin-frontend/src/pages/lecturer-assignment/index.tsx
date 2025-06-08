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
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    // Fetch the lecturers and courses when the component mounts
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      await Promise.all([fetchLecturers(), fetchCourses()]);
    } finally {
      setIsLoading(false);
    }
  };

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

  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f5f5f5'
      }}>
        <div className="admin-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>Loading lecturer and course data...</h3>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Page Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #ddd', padding: '20px 30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0 0 5px 0' }}>Lecturer Assignment</h1>
          <div style={{ color: '#666', fontSize: '0.9rem' }}>Assign courses to lecturers</div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: '30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Summary Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                {lecturers.length}
              </div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Total Lecturers</div>
            </div>
            
            <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                {courses.length}
              </div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Available Courses</div>
            </div>
            
            <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                {Object.values(assignments).reduce((total, courses) => total + courses.length, 0)}
              </div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Total Assignments</div>
            </div>
          </div>

          {/* Lecturers List */}
          <div style={{ display: 'grid', gap: '20px' }}>
            {lecturers.length === 0 ? (
              <div className="admin-card">
                <div className="admin-card-body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <h3 style={{ color: '#666', marginBottom: '10px' }}>No Lecturers Found</h3>
                  <p style={{ color: '#999', fontSize: '0.9rem' }}>
                    No lecturers available for course assignment
                  </p>
                </div>
              </div>
            ) : (
              lecturers.map((lecturer) => (
                <div key={lecturer.lecturer_id} className="admin-card">
                  <div className="admin-card-header">
                    <h3 className="admin-card-title">{lecturer.user.username}</h3>
                    <div style={{ fontSize: '0.85rem', color: '#666' }}>
                      Lecturer ID: {lecturer.lecturer_id}
                    </div>
                  </div>
                  <div className="admin-card-body">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                      
                      {/* Assigned Courses */}
                      <div>
                        <h4 style={{ margin: '0 0 15px 0', fontSize: '1rem', fontWeight: '600' }}>
                          Assigned Courses
                          <span className="admin-badge admin-badge-primary" style={{ marginLeft: '10px' }}>
                            {assignments[lecturer.lecturer_id]?.length || 0}
                          </span>
                        </h4>
                        
                        {assignments[lecturer.lecturer_id]?.length > 0 ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {assignments[lecturer.lecturer_id].map((course: Course) => (
                              <div key={course.course_id} style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                padding: '10px',
                                background: '#f8f9fa',
                                borderRadius: '6px'
                              }}>
                                <div>
                                  <div style={{ fontWeight: '500' }}>{course.name}</div>
                                  <div style={{ fontSize: '0.85rem', color: '#666' }}>{course.course_code}</div>
                                </div>
                                <button
                                  onClick={() => removeCourse(lecturer.lecturer_id, course.course_id)}
                                  className="admin-btn admin-btn-danger admin-btn-sm"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div style={{ 
                            padding: '20px', 
                            textAlign: 'center', 
                            background: '#f8f9fa', 
                            borderRadius: '6px',
                            color: '#666'
                          }}>
                            No courses assigned
                          </div>
                        )}
                      </div>

                      {/* Assign New Course */}
                      <div>
                        <h4 style={{ margin: '0 0 15px 0', fontSize: '1rem', fontWeight: '600' }}>
                          Assign New Course
                        </h4>
                        
                        <div className="admin-form-group" style={{ marginBottom: '0' }}>
                          <select
                            className="admin-form-select"
                            onChange={(e) => {
                              if (e.target.value) {
                                assignCourse(lecturer.lecturer_id.toString(), e.target.value);
                                e.target.value = ""; // Reset selection
                              }
                            }}
                            defaultValue=""
                          >
                            <option value="" disabled>Select a course to assign</option>
                            {courses
                              .filter(course => {
                                const isAlreadyAssigned = assignments[lecturer.lecturer_id]?.some(
                                  (assigned: Course) => assigned.course_id === course.course_id
                                );
                                return !isAlreadyAssigned;
                              })
                              .map((course) => (
                                <option key={course.course_id} value={course.course_id}>
                                  {course.course_code} - {course.name}
                                </option>
                              ))
                            }
                          </select>
                        </div>

                        {courses.filter(course => {
                          const isAlreadyAssigned = assignments[lecturer.lecturer_id]?.some(
                            (assigned: Course) => assigned.course_id === course.course_id
                          );
                          return !isAlreadyAssigned;
                        }).length === 0 && (
                          <div style={{ 
                            padding: '20px', 
                            textAlign: 'center', 
                            background: '#f8f9fa', 
                            borderRadius: '6px',
                            color: '#666',
                            marginTop: '10px'
                          }}>
                            All courses are already assigned
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}