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
  const [isLoadingCourse, setIsLoadingCourse] = useState<boolean>(true);

  useEffect(() => {
    if (!isLoading && !currentAdmin) {
      router.push("/"); 
    }
    fetchCourse();
    
  }, [currentAdmin, isLoading, id, router]);

  const fetchCourse = async () => {
    setIsLoadingCourse(true);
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
    } finally {
        setIsLoadingCourse(false);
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
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f5f5f5'
      }}>
        <div className="admin-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>Loading authentication status...</h3>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
            <Link href="/course-management" className="admin-btn admin-btn-ghost admin-btn-sm">
              ← Back
            </Link>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0' }}>Edit Course</h1>
          </div>
          <div style={{ color: '#666', fontSize: '0.9rem' }}>Update course information</div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: '30px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          
          {isLoadingCourse ? (
            <div className="admin-card">
              <div className="admin-card-body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                <h3 style={{ color: '#666', marginBottom: '10px' }}>Loading Course Data...</h3>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                  Please wait while we fetch the course information
                </p>
              </div>
            </div>
          ) : (
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="admin-card-title">Course Details</h3>
                {id && (
                  <div style={{ fontSize: '0.85rem', color: '#666' }}>
                    Course ID: {id}
                  </div>
                )}
              </div>
              <div className="admin-card-body">
                
                <div className="admin-form-group">
                  <label className="admin-form-label" htmlFor="courseCode">
                    Course Code
                  </label>
                  <input
                    id="courseCode"
                    className="admin-form-input"
                    name="courseCode"
                    placeholder="e.g., COSC2758"
                    maxLength={50}
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label" htmlFor="courseName">
                    Course Name
                  </label>
                  <input
                    id="courseName"
                    className="admin-form-input"
                    name="courseName"
                    placeholder="e.g., Full Stack Development"
                    maxLength={50}
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label" htmlFor="courseSemester">
                    Semester
                  </label>
                  <select
                    id="courseSemester"
                    className="admin-form-select"
                    value={courseSemester || ''}
                    onChange={(e) => setCourseSemester(parseInt(e.target.value))}
                    name="courseSemester"
                    required
                  >
                    <option value="">Select Semester</option>
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
                  <button 
                    onClick={handleEditCourse}
                    className="admin-btn admin-btn-primary"
                  >
                    Update Course
                  </button>
                  <Link 
                    href="/course-management"
                    className="admin-btn admin-btn-outline"
                  >
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}