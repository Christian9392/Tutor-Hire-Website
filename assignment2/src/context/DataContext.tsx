import React, { createContext, useContext, useEffect, useState } from "react";
import { Course, CourseList } from "../types/course";
import { Applicant, ApplicantList } from "../types/applicant";

export interface DataContextType {
    courses: Course[];
    applicants: Applicant[];
    addApplicant: (newApplicant: Applicant) => void
    updateApplicant: (id: string, updatedApplicant: Partial<Applicant>) => void;
    getTotalApplicants: () => number
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({children}: {children: React.ReactNode}) {

    const[courses, setCourses] = useState<Course[]>([]);
    const[applicants, setApplicants] = useState<Applicant[]>([]);

     useEffect(() => {

            // Initialize courses from localStorage or use defaults
            const storedCourses = localStorage.getItem('courses');
            if (storedCourses) {
                setCourses(JSON.parse(storedCourses));
            } 
            // Initialise with sample courses
            else {
                localStorage.setItem('courses', JSON.stringify(CourseList));
                setCourses(CourseList);
            }


            // Initialize courses from localStorage or use defaults
            const storedApplicants = localStorage.getItem('applicants');
            if (storedApplicants) {
                setApplicants(JSON.parse(storedApplicants));
            } 
            // Initialise with sample courses
            else {
                localStorage.setItem('applicants', JSON.stringify(ApplicantList));
                setApplicants(ApplicantList);
            }

        }, []);
    
     // add a new applicant
     const addApplicant = (newApplicant: Applicant) => {
        setApplicants((prevApplicants) => {
            const allApplicants = [...prevApplicants, newApplicant];
            localStorage.setItem('applicants', JSON.stringify(allApplicants));
            return allApplicants;
        });
    };

    // find total applicants
    const getTotalApplicants = () => {
        return applicants.length;
    }

    // update an existing applicant
    const updateApplicant = (id: string, updatedApplicant: Partial<Applicant>) => {
        setApplicants((prevApplicants) =>
            prevApplicants.map((applicant) =>
                applicant.applicantID === id ? { ...applicant, ...updatedApplicant } : applicant
            )
        );
        // Update localStorage 
        const updatedApplicants = applicants.map((applicant) =>
            applicant.applicantID === id ? { ...applicant, ...updatedApplicant } : applicant
        );
        localStorage.setItem('applicants', JSON.stringify(updatedApplicants));
    };


    return (
        <DataContext.Provider value={{courses, applicants, addApplicant, getTotalApplicants, updateApplicant}}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error("useCourse must be used within a CourseProvider")
    }
    return context
}