import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { useData } from "../context/DataContext";
import { Course } from "../types/course";
import applicationService from "@/services/applicationService";

export default function Candidate() {

    // Intialize contexts
    const {currentUser} = useAuth();
    const {addApplication} = useData();

    // Form hooks
    const [selectedCourse, setSelectedCourse] = useState<string>('');
    const [formActive, setFormActive] = useState<boolean>(false);
    const [selectedRole, setSelectedRole] = useState<string>("");
    const [selectedAvailability, setSelectedAvailability] = useState<string>("");
    const [skills, setSkills] = useState<string>("");
    const [previousRoles, setPreviousRoles] = useState<string>("");
    const [selectedAcademicCredentials, setSelectedAcademicCredentials] = useState<string>("");

    // Errors
    const [errors, setErrors] = useState({
        courseCode: "",
        roleType: "",
        previousRoles: "",
        availability: "",
        skills: "",
        academicCredentials: ""
      });

    // Get list of courses
    const [courses, setCourses] = useState<Course[]>([]);
    const coursesRaw = useData();
    useEffect(() => {
        setCourses(coursesRaw.courses);
    }, [coursesRaw])

    // Create success message 
    const [successMessage, setSuccessMessage] = useState<string>("");
    const toggleSuccessMessage = () => {
        setSuccessMessage("Form submitted successfully. Redirecting...");
        setFormActive(false);
        setTimeout(() => {
            setSuccessMessage("");
        }, 2000)
    }

    // toggle application form
    const toggleForm = (state: boolean) => {
        
        // Reset errors and form details
        setErrors({courseCode: "", roleType: "", previousRoles: "", availability: "", skills: "", academicCredentials: ""})
        setSelectedCourse("");
        setSelectedRole("");
        setPreviousRoles("");
        setSelectedAvailability("");
        setSkills("");
        setSelectedAcademicCredentials("");

        // Toggle form
        setFormActive(state);
    }

    // handle course selection
    const handleCourseChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedCourse(event.target.value);
    };

    // handle role change 
    const handleRoleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedRole(event.target.value as "Tutor" | "Lab Assistant");
    }

    // handle availability change 
    const handleAvailabilityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedAvailability(event.target.value as "full-time" | "part-time");
    }

    // handle skill change
    const handleSkillsChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setSkills(event.target.value);
    }

    // handle previous roles
    const handlePreviousRoleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setPreviousRoles(event.target.value);
    }
    
    // handle academic dropdown change
    const handleAcademicCredentialsChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedAcademicCredentials(event.target.value);
    }

    const checkDuplicateApplication = async (candidateId: number, courseCode: string, roleType: string): Promise<boolean> => {
        try {
            const applications = await applicationService.getAllApplications();
            return applications.some(application => 
                application.course.course_code === courseCode && 
                application.candidate.candidate_id === candidateId &&
                application.role_type === roleType // Add this condition to check for role type
            );
        } catch (error) {
            console.error("Error checking for duplicate applications:", error);
            return false; 
        }
    }


    // Validate course code is not null or empty
    const validateCourseCode = (code: string) => {
        return code ? true : false
    };

    // Validate role can only be "tutor" or "Lab Assistant"
    const validateRoleType = (role: string) => {
        return (role === "Tutor" || role === "Lab Assistant");
    }

    // Validate previousRole is not null or empty, also check that length is between 0 and 1000
    const validatePreviousRole = (roles: string) => {
        if (roles && roles.length >= 0 && roles.length <= 1000) {
            return true;
        }
        return false;
    }

    // Validate availability can only be "full-time" or "part-time"
    const validateAvailability = (availablity: string) => {
        return (availablity === "full-time" || availablity === "part-time");
    }

    // Validate skills is not null or empty, also check that length is between 0 and 1000
    const validateSkills = (skills: string) => {

        if (skills && skills.length >= 0 && skills.length <= 1000) {
            return true;
        }
        return false;
    }

    // Valiate academic credentials is not null or empty
    const validateAcademicCredentials = (academicCredentials: string) => {
        return academicCredentials ? true : false;
    }

    // Handle submitting the application
    const handleSubmit = async () => {

        // Reset errors
        setErrors({courseCode: "", roleType: "", previousRoles: "", availability: "", skills: "", academicCredentials: ""})

        // Validate all user inputs
        console.log(selectedCourse)
        if (!validateCourseCode(selectedCourse)) {
            setErrors((prev) => ({...prev, courseCode: "Please select a course"}))
            return;
        }
        if (!validateRoleType(selectedRole)) {
            setErrors((prev) => ({...prev, roleType: "Please select a role"}))
            return;
        }
        if (!validatePreviousRole(previousRoles)) {
            setErrors((prev) => ({...prev, previousRoles: "Please enter any previous roles"}))
            return;
        }
        if (!validateAvailability(selectedAvailability)) {
            setErrors((prev) => ({...prev, availability: "Please select an availability"}))
            return;
        }
        if (!validateSkills(skills)) {
            setErrors((prev) => ({...prev, skills: "Please provide any skills you have"}))
            return;
        }
        if (!validateAcademicCredentials(selectedAcademicCredentials)) {
            setErrors((prev) => ({...prev, academicCredentials: "Please select your academic credentials"}))
            return;
        }

        if (currentUser) {
            const hasDuplicate = await checkDuplicateApplication(currentUser.user_id, selectedCourse, selectedRole); // Pass selectedRole here
            
            if (hasDuplicate) {
                setErrors(prev => ({
                    ...prev, 
                    courseCode: `You have already applied for this course as a ${selectedRole}` // Update error message for clarity
                }));
                return;
            }
        }

        if (currentUser) {
            createApplication(currentUser.user_id.toString(), selectedCourse, selectedRole, previousRoles, selectedAvailability, skills, selectedAcademicCredentials)
        }
        
        
        // // Create new applicant with all form details
        // const newApplicant: Applicant = {
        //     applicantID: (getTotalApplicants() + 1).toString(),
        //     tutorName: user?.name,
        //     tutorID: user?.id,
        //     tutorEmail: user?.email,
        //     courseCode: selectedCourse,
        //     roleType: selectedRole,  
        //     previousRoles: previousRoles,
        //     availability: selectedAvailability,  
        //     skills: skills,
        //     timesChosen: 0,
        //     academicCredentials: selectedAcademicCredentials,
        //     selected: {},
        //     ranking: {},
        //     comments: {}
        // }

        // Add applicant to list and create success message

        toggleSuccessMessage();
        

        // Reset roles
        setSelectedCourse("");
        setSelectedRole("");
        setPreviousRoles("");
        setSelectedAvailability("");
        setSkills("");
        setSelectedAcademicCredentials("");
    }

    const createApplication = async (user_id: string, selectedCourse: string, selectedRole: string, previousRoles: string, selectedAvailability: string, skills: string, selectedAcademicCredentials: string) => {
        const success = await addApplication(user_id, selectedCourse, selectedRole, previousRoles, selectedAvailability, skills, selectedAcademicCredentials)
        return success;
    }

    return (

        currentUser?.userRole !== "Candidate" ? (<div> Please login as a Candidate to use this webpage</div>
        ) : (
            <div className="main">  
                <h1 className="main-h1">Candidate Dashboard</h1>
                {successMessage ? ( <div>{successMessage}</div>
                ) : (
                    !formActive ? (
                        <div className="section">
                            <p className="main-p1"> Welcome to the Candidate Dashboard. <br/> Here you can create create applications for tutor or lab-assistant based roles</p>
                            <button onClick={() => toggleForm(true)} className="btn btn-primary">
                                Create Application
                            </button>
                        </div>
                    ) : (
                        <div className="section">
                            <div className="form-dropdown">
                                <h3>Available courses</h3>
                                <select value={selectedCourse} onChange={handleCourseChange} className="form-select">
                                    <option value="">Select a Course</option>
                                    {courses.map(course => (
                                    <option key={course.course_code} value={course.course_code}>
                                        {course.course_code} - {course.name}
                                    </option>
                                    ))}
                                </select>
                                {errors.courseCode && <p className="error">{errors.courseCode}</p>}
                                </div>

                            <div className="form-dropdown">
                                <h3>Select a role</h3>
                                <select value={selectedRole} onChange={handleRoleChange} className="form-select">
                                    <option value="">Select a role</option>
                                    <option value="Tutor">Tutor</option>
                                    <option value="Lab Assistant">Lab Assistant</option>
                                </select>
                                {errors.roleType && <p className="error">{errors.roleType}</p>}
                            </div>

                            <div className="form-text">
                                <h3>Describe any roles you have had previously</h3>
                                <textarea id="previous-roles" value={previousRoles} rows={3} onChange={handlePreviousRoleChange}
                                />
                                {errors.previousRoles && <p className="error">{errors.previousRoles}</p>}
                            </div>

                            <div className="form-dropdown">
                                <h3>Availabilites</h3>
                                <select value={selectedAvailability} onChange={handleAvailabilityChange} className="form-select">
                                    <option value="">Select an Availability</option>
                                    <option value="part-time">Part Time</option>
                                    <option value="full-time">Full Time</option>
                                </select>
                                {errors.availability && <p className="error">{errors.availability}</p>}
                            </div>

                            <div className="form-text">
                                <h3>Describe any skills you have</h3>
                                <textarea id="skills" value={skills} rows={3} onChange={handleSkillsChange}
                                />
                                {errors.skills && <p className="error">{errors.skills}</p>}
                            </div>

                            <div className="form-dropdown">
                                <h3>Academic Credentials</h3>
                                <select value={selectedAcademicCredentials} onChange={handleAcademicCredentialsChange} className="form-select">
                                    <option value="">Select Academic Credentials </option>
                                    <option value="diploma">Diploma</option>
                                    <option value="associate-degree">Associate degree</option>
                                    <option value="bachelors-degree">Bachelors degree</option>
                                    <option value="masters-degree">Masters degree</option>
                                    <option value="professional-degree">Professional degree</option>
                                    <option value="doctoral-degree">Doctoral degree</option>
                                    <option value="certificate">Certificate</option>
                                    <option value="none">None</option>
                                    <option value="other">Other</option>
                                </select>
                                {errors.academicCredentials && <p className="error">{errors.academicCredentials}</p>}
                            </div>

                            <button onClick={handleSubmit} className="btn btn-primary">
                                Submit Application
                            </button>


                            <div className="btn-return">
                                <button onClick={() => toggleForm(false)} className="btn">
                                    Return
                                </button>
                            </div>
                        </div>
                    )
                )}
            </div>
        )
    )
}