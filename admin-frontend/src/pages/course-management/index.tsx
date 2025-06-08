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
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f5f5f5'
      }}>
        <div className="admin-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>Loading...</h3>
        </div>
      </div>
    );
  }

  if (!currentAdmin) {
    return null; 
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Page Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #ddd', padding: '20px 30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0 0 5px 0' }}>Course Management</h1>
          <div style={{ color: '#666', fontSize: '0.9rem' }}>Add, edit, and delete courses by semester</div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: '30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Semester Filter & Actions */}
          <div className="admin-card" style={{ marginBottom: '20px' }}>
            <div className="admin-card-header">
              <h3 className="admin-card-title">Filter & Actions</h3>
            </div>
            <div className="admin-card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <div className="admin-form-group" style={{ marginBottom: '0', minWidth: '200px' }}>
                  <label className="admin-form-label" htmlFor="semester">
                    Select Semester
                  </label>
                  <select 
                    id="semester"
                    className="admin-form-select"
                    onChange={handleSemesterChange} 
                    value={courseSemester || ''}
                  >
                    <option value="">Select Semester</option>
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                  </select>
                </div>
                
                <div style={{ marginTop: '25px' }}>
                  <Link href="/course-management/create" className="admin-btn admin-btn-primary">
                    Create New Course
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Courses Table */}
          {courseSemester && (
            <div className="admin-table-container">
              <div className="admin-table-header">
                <h3 className="admin-table-title">
                  Semester {courseSemester} Courses
                </h3>
                <div className="admin-text-sm" style={{ color: '#666' }}>
                  Total courses: {coursesBySem.length}
                </div>
              </div>
              
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Course Code</th>
                    <th>Course Name</th>
                    <th>Course ID</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {coursesBySem.length === 0 ? (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        No courses found for this semester
                      </td>
                    </tr>
                  ) : (
                    coursesBySem.map(course => (
                      <tr key={course.course_id}>
                        <td style={{ fontWeight: '600', fontFamily: 'monospace' }}>
                          {course.course_code}
                        </td>
                        <td style={{ fontWeight: '500' }}>
                          {course.name}
                        </td>
                        <td style={{ color: '#666', fontSize: '0.9rem' }}>
                          {course.course_id}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <Link 
                              href={`/course-management/edit/${course.course_id}`}
                              className="admin-btn admin-btn-outline admin-btn-sm"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDeleteCourse(course.course_id)}
                              className="admin-btn admin-btn-danger admin-btn-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* No Semester Selected */}
          {!courseSemester && (
            <div className="admin-card">
              <div className="admin-card-body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                <h3 style={{ color: '#666', marginBottom: '10px' }}>Select a Semester</h3>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                  Choose a semester from the dropdown above to view and manage courses
                </p>
              </div>
            </div>
          )}

          {/* Summary Stats */}
          {courseSemester && coursesBySem.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
              <div className="admin-card" style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '5px' }}>
                  {coursesBySem.length}
                </div>
                <div style={{ color: '#666', fontSize: '0.9rem' }}>
                  Total Courses in Semester {courseSemester}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}