import React, { createContext, useContext, useEffect, useState } from "react";
import { Course } from "../types/course";

import applicationService from "../services/applicationService";
import courseService from "../services/courseService";
import { Application } from "../types/application";

export interface DataContextType {
    courses: Course[];
    applications: Application[];
    addApplication: (user_id: string, selectedCourse: string, role_type: string, previous_roles: string, availability: string, skills: string, academic_credentials: string) => Promise<boolean>
}


const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({children}: {children: React.ReactNode}) {

    const[courses, setCourses] = useState<Course[]>([]);
    const[applications, setApplications] = useState<Application[]>([]);

     useEffect(() => {
            
            fetchCourses();
        }, []);


        const fetchCourses = async () => {
            try {
                const storedCourses = await courseService.getAllCourses();

                // const allApplications =  await applicationService.getAllApplications()
                // console.log(allApplications)

                // set courses from database
                if(storedCourses) {
                    setCourses(storedCourses)
                }
            } catch (error) {
                console.log("error getting courses", error)
            }
        } 
    
     // add a new application
     const addApplication = async (user_id: string, selectedCourse: string, role_type: string, previous_roles: string, availability: string, skills: string, academic_credentials: string) => {
        try {
            const savedApplication = await applicationService.createApplication(user_id, selectedCourse, role_type, previous_roles, availability, skills, academic_credentials);
            setApplications(prev => [...prev, savedApplication])
            return true
        } catch (error) {
            console.error("Error creating application:", error);
            return false
        }
    };

    


    return (
        <DataContext.Provider value={{courses, addApplication, applications}}>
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