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
                        <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0' }}>Create New Course</h1>
                    </div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Add a new course to the system</div>
                </div>
            </div>

            {/* Main Content */}
            <main style={{ padding: '30px' }}>
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    
                    <div className="admin-card">
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">Course Details</h3>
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
                                    onClick={handleCourseFormSubmit}
                                    className="admin-btn admin-btn-primary"
                                >
                                    Create Course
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

                </div>
            </main>
        </div>
    );
}