import { useState } from "react";
import { courseService, applicationService } from "../../services/api"; 


export default function Reports() {
    const [selectedReport, setSelectedReport] = useState<string | null>(null);
    const [reportData, setReportData] = useState<any>(null);

    // Generate report
    const generateReport = async (reportType: string) => {
        setSelectedReport(reportType);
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


  return (
    <div>
        <div>
            <h3>Select a Report</h3>
            <button onClick={() => generateReport("candidatesPerCourse")}>
                List of candidates chosen for each of the courses
            </button>
            <button onClick={() => generateReport("moreThanThreeCourses")}>
                A candidate chosen for more than 3 courses
            </button>
            <button onClick={() => generateReport("noCourses")}>
                Candidates who have not been chosen for any of the courses
            </button>
        </div>

        <div>
            {selectedReport && (
            <div>
                <h3>Generated Report: {selectedReport}</h3>
                <pre>{JSON.stringify(reportData, null, 2)}</pre>
            </div>
            )}
        </div>
    </div>
  );
}
