import React, { createContext, useContext, useEffect, useState } from "react";
import { Course, CourseList } from "../types/course";
import { Applicant, ApplicantList } from "../types/applicant";
import applicationService from "../services/applicationService";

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
     const addApplicant = async (newApplicant: Applicant) => {
        try {
            const savedApplication = await applicationService.createApplication(newApplicant);
            setApplicants(prev => [...prev, savedApplication])
        } catch (error) {
            console.error("Error creating application:", error);
        }
    };

    // find total applicants
    const getTotalApplicants = () => {
        return applicants.length;
    }

    // update an existing applicant
    const updateApplicant = async (id: string, updatedApplicant: Partial<Applicant>) => {
        try {
            const updatedApplication = await applicationService.updateApplication(id, updatedApplicant);
            setApplicants(prev => prev.map(app => app.applicantID === id ? updatedApplication : app));
        } catch (error) {
            console.error("Error updating application:", error);
        }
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