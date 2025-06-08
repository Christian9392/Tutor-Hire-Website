import { useState } from "react";
import { courseService, applicationService } from "../../services/api"; 

export default function Reports() {
    const [selectedReport, setSelectedReport] = useState<string | null>(null);
    const [reportData, setReportData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Generate report
    const generateReport = async (reportType: string) => {
        setSelectedReport(reportType);
        setIsLoading(true);
        try {
            let data = null;

            if (reportType == "candidatesPerCourse") {
                data = await generatePerCourse();
            } 
            else if (reportType == "moreThanThreeCourses") {
                data = await generateMoreThanThreeCourses();
            }
            else if (reportType == "noCourses") {
                data = await generateNoCourses();
            }

            setReportData(data);
        } catch (error) {
            console.error("Error generating report:", error);
            setReportData(null);
        } finally {
            setIsLoading(false);
        }
    };

    // Generate report per candidates chosen
    const generatePerCourse = async () => {
        // Fetch all courses and applications
        const courses = await courseService.getAllCourses();
        const applicationsData = await applicationService.getAllApplications(); 

        // Store each course and their candidates
        const report = courses.map(course => {
            const selectedApplications = applicationsData.filter(application =>
                application.course.course_id === course.course_id && 
                application.applicationReviews.some(review => review.selected === true)  
            );

            // Get candidate usernames
            const candidatesForCourse = selectedApplications.map(application => application.candidate.user.username);

            return { course: course.name, candidates: candidatesForCourse};
        });

        return report;
    };

    // Generate report for more than 3 candidates chosen
    const generateMoreThanThreeCourses = async () => {
        const applicationsData = await applicationService.getAllApplications(); 
        const candidateCourseCount: { [candidateId: string]: number } = {};

        // Loop through all applications
        applicationsData.forEach((application) => {
            const isSelected = application.applicationReviews.some(review => review.selected === true);

            //f selected then incremeent selected count
            if (isSelected) {
                const candidateId = application.candidate.candidate_id;
                if (candidateCourseCount[candidateId]) {
                    candidateCourseCount[candidateId] += 1;
                } else {
                    candidateCourseCount[candidateId] = 1;
                }
            }
        });

        const candidatesWithMoreThanThreeCourses = Object.keys(candidateCourseCount)
            .filter(candidateId => candidateCourseCount[candidateId] > 3)
            .map(candidateId => {
                return {
                    candidateId,
                    selectedCoursesCount: candidateCourseCount[candidateId],
                };
            });

        return candidatesWithMoreThanThreeCourses;
    };

    // Generate report for none chosen
    const generateNoCourses = async () => {
        const applicationsData = await applicationService.getAllApplications(); 

        const candidatesWithNoCourses = applicationsData.filter((application) => {
            const hasNoSelectedCourse = !application.applicationReviews.some(review => review.selected === true);
            return hasNoSelectedCourse;
        });

        const candidates = candidatesWithNoCourses.map(application => application.candidate.user.username);
        return candidates;
    };

    const getReportTitle = (reportType: string) => {
        switch(reportType) {
            case "candidatesPerCourse": return "Candidates Chosen for Each Course";
            case "moreThanThreeCourses": return "Candidates Chosen for More Than 3 Courses";
            case "noCourses": return "Candidates Not Chosen for Any Course";
            default: return "Report";
        }
    };

    const renderReportData = () => {
        if (!reportData) return null;

        if (selectedReport === "candidatesPerCourse") {
            return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {reportData.map((courseData: any, index: number) => (
                        <div key={index} style={{ 
                            padding: '15px', 
                            background: '#f8f9fa', 
                            borderRadius: '6px',
                            border: '1px solid #dee2e6'
                        }}>
                            <h4 style={{ margin: '0 0 10px 0', fontWeight: '600' }}>
                                {courseData.course}
                                <span className="admin-badge admin-badge-primary" style={{ marginLeft: '10px' }}>
                                    {courseData.candidates.length} selected
                                </span>
                            </h4>
                            {courseData.candidates.length > 0 ? (
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {courseData.candidates.map((candidate: string, candidateIndex: number) => (
                                        <span key={candidateIndex} className="admin-badge admin-badge-success">
                                            {candidate}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <span style={{ color: '#666', fontStyle: 'italic' }}>No candidates selected</span>
                            )}
                        </div>
                    ))}
                </div>
            );
        }

        if (selectedReport === "moreThanThreeCourses") {
            return (
                <div>
                    {reportData.length > 0 ? (
                        <div className="admin-table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Candidate ID</th>
                                        <th>Number of Courses</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.map((candidate: any, index: number) => (
                                        <tr key={index}>
                                            <td>{candidate.candidateId}</td>
                                            <td>
                                                <span className="admin-badge admin-badge-warning">
                                                    {candidate.selectedCoursesCount} courses
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div style={{ 
                            padding: '40px', 
                            textAlign: 'center', 
                            background: '#f8f9fa', 
                            borderRadius: '6px'
                        }}>
                            <span className="admin-badge admin-badge-success">No candidates selected for more than 3 courses</span>
                        </div>
                    )}
                </div>
            );
        }

        if (selectedReport === "noCourses") {
            return (
                <div>
                    {reportData.length > 0 ? (
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
                            gap: '10px' 
                        }}>
                            {reportData.map((candidate: string, index: number) => (
                                <div key={index} style={{ 
                                    padding: '10px', 
                                    background: '#ffebee', 
                                    borderRadius: '6px',
                                    border: '1px solid #ffcdd2'
                                }}>
                                    <span style={{ fontWeight: '500' }}>{candidate}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ 
                            padding: '40px', 
                            textAlign: 'center', 
                            background: '#f8f9fa', 
                            borderRadius: '6px'
                        }}>
                            <span className="admin-badge admin-badge-success">All candidates have been selected for at least one course</span>
                        </div>
                    )}
                </div>
            );
        }

        return null;
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
            {/* Page Header */}
            <div style={{ background: 'white', borderBottom: '1px solid #ddd', padding: '20px 30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: '0 0 5px 0' }}>Reports</h1>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Generate and view system reports</div>
                </div>
            </div>

            {/* Main Content */}
            <main style={{ padding: '30px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    
                    {/* Report Selection */}
                    <div className="admin-card" style={{ marginBottom: '30px' }}>
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">Available Reports</h3>
                        </div>
                        <div className="admin-card-body">
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
                                <button 
                                    onClick={() => generateReport("candidatesPerCourse")}
                                    className={`admin-btn ${selectedReport === "candidatesPerCourse" ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                                    disabled={isLoading}
                                    style={{ padding: '15px', textAlign: 'left', height: 'auto' }}
                                >
                                    <div style={{ fontWeight: '600', marginBottom: '5px' }}>Candidates Per Course</div>
                                    <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>
                                        List of candidates chosen for each course
                                    </div>
                                </button>

                                <button 
                                    onClick={() => generateReport("moreThanThreeCourses")}
                                    className={`admin-btn ${selectedReport === "moreThanThreeCourses" ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                                    disabled={isLoading}
                                    style={{ padding: '15px', textAlign: 'left', height: 'auto' }}
                                >
                                    <div style={{ fontWeight: '600', marginBottom: '5px' }}>High Assignment Candidates</div>
                                    <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>
                                        Candidates chosen for more than 3 courses
                                    </div>
                                </button>

                                <button 
                                    onClick={() => generateReport("noCourses")}
                                    className={`admin-btn ${selectedReport === "noCourses" ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                                    disabled={isLoading}
                                    style={{ padding: '15px', textAlign: 'left', height: 'auto' }}
                                >
                                    <div style={{ fontWeight: '600', marginBottom: '5px' }}>Unassigned Candidates</div>
                                    <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>
                                        Candidates not chosen for any course
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Report Results */}
                    {selectedReport && (
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3 className="admin-card-title">{getReportTitle(selectedReport)}</h3>
                                {!isLoading && reportData && (
                                    <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                        Generated on {new Date().toLocaleString()}
                                    </div>
                                )}
                            </div>
                            <div className="admin-card-body">
                                {isLoading ? (
                                    <div style={{ textAlign: 'center', padding: '40px' }}>
                                        <h3 style={{ color: '#666', marginBottom: '10px' }}>Generating Report...</h3>
                                        <p style={{ color: '#999', fontSize: '0.9rem' }}>
                                            Please wait while we fetch the data
                                        </p>
                                    </div>
                                ) : (
                                    renderReportData()
                                )}
                            </div>
                        </div>
                    )}

                    {/* No Report Selected */}
                    {!selectedReport && (
                        <div className="admin-card">
                            <div className="admin-card-body" style={{ textAlign: 'center', padding: '60px 20px' }}>
                                <h3 style={{ color: '#666', marginBottom: '10px' }}>Select a Report</h3>
                                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                                    Choose one of the available reports above to get started
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}