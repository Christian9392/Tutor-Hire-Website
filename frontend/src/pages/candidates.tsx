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
        currentUser?.userRole !== "Candidate" ? (
            <div className="main">
                <div className="section" style={{textAlign: 'center', padding: '3rem'}}>
                    <h2 style={{color: 'var(--danger-color)', marginBottom: '1rem'}}>Access Denied</h2>
                    <p>Please login as a Candidate to use this webpage</p>
                </div>
            </div>
        ) : (
            <div className="main">
                {/* Header Section */}
                <div className="hero-section" style={{marginBottom: '2rem'}}>
                    <h1 className="hero-subtitle">Candidate Dashboard</h1>
                    <p className="hero-description">
                        Apply for tutor and lab assistant positions across various courses. Create and manage your applications with ease.
                    </p>
                </div>

                {successMessage ? (
                    <div style={{
                        background: 'var(--success-color)',
                        color: 'white',
                        padding: '2rem',
                        borderRadius: 'var(--border-radius)',
                        textAlign: 'center',
                        marginBottom: '2rem',
                        boxShadow: 'var(--shadow)'
                    }}>
                        <h3 style={{marginBottom: '0.5rem'}}>Success!</h3>
                        <p>{successMessage}</p>
                    </div>
                ) : !formActive ? (
                    /* Dashboard Welcome Section */
                    <div className="section" style={{textAlign: 'center', padding: '3rem'}}>
                        <div style={{maxWidth: '600px', margin: '0 auto'}}>
                            <h2 style={{color: 'var(--primary-color)', marginBottom: '1.5rem'}}>
                                Welcome to Your Dashboard
                            </h2>
                            <p style={{
                                fontSize: '1.1rem', 
                                color: 'var(--text-light)', 
                                marginBottom: '2rem',
                                lineHeight: '1.6'
                            }}>
                                Ready to join our academic community? Create applications for tutor or lab assistant positions 
                                and showcase your skills and experience to potential course coordinators.
                            </p>
                            
                            <div style={{
                                background: 'var(--light-bg)',
                                padding: '1.5rem',
                                borderRadius: 'var(--border-radius)',
                                marginBottom: '2rem'
                            }}>
                                <h3 style={{color: 'var(--text-color)', marginBottom: '1rem'}}>Application Process</h3>
                                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', textAlign: 'center'}}>
                                    <div>
                                        <div style={{
                                            background: 'var(--primary-color)',
                                            color: 'white',
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 0.5rem',
                                            fontWeight: 'bold'
                                        }}>1</div>
                                        <p style={{fontSize: '0.9rem'}}>Choose Course</p>
                                    </div>
                                    <div>
                                        <div style={{
                                            background: 'var(--primary-color)',
                                            color: 'white',
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 0.5rem',
                                            fontWeight: 'bold'
                                        }}>2</div>
                                        <p style={{fontSize: '0.9rem'}}>Select Role</p>
                                    </div>
                                    <div>
                                        <div style={{
                                            background: 'var(--primary-color)',
                                            color: 'white',
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 0.5rem',
                                            fontWeight: 'bold'
                                        }}>3</div>
                                        <p style={{fontSize: '0.9rem'}}>Submit Details</p>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => toggleForm(true)} 
                                className="btn btn-primary btn-lg"
                                style={{
                                    minWidth: '200px',
                                    boxShadow: 'var(--shadow)'
                                }}
                            >
                                Create New Application
                            </button>
                        </div>
                    </div>
                ) : (
                    /* Application Form */
                    <div className="section" style={{maxWidth: '800px', margin: '0 auto'}}>
                        <div style={{marginBottom: '2rem', textAlign: 'center'}}>
                            <h2 style={{color: 'var(--primary-color)', marginBottom: '0.5rem'}}>
                                New Application
                            </h2>
                            <p style={{color: 'var(--text-light)'}}>
                                Fill out all fields to submit your application
                            </p>
                        </div>

                        <form style={{display: 'grid', gap: '1.5rem'}}>
                            {/* Course Selection */}
                            <div className="form-dropdown">
                                <h3>Available Courses</h3>
                                <select 
                                    value={selectedCourse} 
                                    onChange={handleCourseChange} 
                                    className="form-select"
                                    style={{
                                        border: errors.courseCode ? '2px solid var(--danger-color)' : '1px solid var(--border-color)'
                                    }}
                                >
                                    <option value="">Select a Course</option>
                                    {courses.map(course => (
                                        <option key={course.course_code} value={course.course_code}>
                                            {course.course_code} - {course.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.courseCode && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.courseCode}
                                    </p>
                                )}
                            </div>

                            {/* Role Selection */}
                            <div className="form-dropdown">
                                <h3>Select a Role</h3>
                                <select 
                                    value={selectedRole} 
                                    onChange={handleRoleChange} 
                                    className="form-select"
                                    style={{
                                        border: errors.roleType ? '2px solid var(--danger-color)' : '1px solid var(--border-color)'
                                    }}
                                >
                                    <option value="">Select a role</option>
                                    <option value="Tutor">Tutor</option>
                                    <option value="Lab Assistant">Lab Assistant</option>
                                </select>
                                {errors.roleType && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.roleType}
                                    </p>
                                )}
                            </div>

                            {/* Previous Roles */}
                            <div className="form-text">
                                <h3>Previous Experience</h3>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem'}}>
                                    Describe any relevant roles or experience you have had previously
                                </p>
                                <textarea 
                                    id="previous-roles" 
                                    value={previousRoles} 
                                    rows={4} 
                                    onChange={handlePreviousRoleChange}
                                    placeholder="e.g., Teaching assistant for mathematics, Lab supervisor for chemistry courses..."
                                    style={{
                                        border: errors.previousRoles ? '2px solid var(--danger-color)' : '1px solid var(--border-color)',
                                        resize: 'vertical',
                                        minHeight: '100px'
                                    }}
                                />
                                <div style={{fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.25rem'}}>
                                    {previousRoles.length}/1000 characters
                                </div>
                                {errors.previousRoles && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.previousRoles}
                                    </p>
                                )}
                            </div>

                            {/* Availability */}
                            <div className="form-dropdown">
                                <h3>Availability</h3>
                                <select 
                                    value={selectedAvailability} 
                                    onChange={handleAvailabilityChange} 
                                    className="form-select"
                                    style={{
                                        border: errors.availability ? '2px solid var(--danger-color)' : '1px solid var(--border-color)'
                                    }}
                                >
                                    <option value="">Select an Availability</option>
                                    <option value="part-time">Part Time</option>
                                    <option value="full-time">Full Time</option>
                                </select>
                                {errors.availability && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.availability}
                                    </p>
                                )}
                            </div>

                            {/* Skills */}
                            <div className="form-text">
                                <h3>Skills & Qualifications</h3>
                                <p style={{fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem'}}>
                                    Highlight your relevant skills, technical abilities, and qualifications
                                </p>
                                <textarea 
                                    id="skills" 
                                    value={skills} 
                                    rows={4} 
                                    onChange={handleSkillsChange}
                                    placeholder="e.g., Programming languages (Python, Java), Data analysis, Communication skills, Subject expertise..."
                                    style={{
                                        border: errors.skills ? '2px solid var(--danger-color)' : '1px solid var(--border-color)',
                                        resize: 'vertical',
                                        minHeight: '100px'
                                    }}
                                />
                                <div style={{fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.25rem'}}>
                                    {skills.length}/1000 characters
                                </div>
                                {errors.skills && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.skills}
                                    </p>
                                )}
                            </div>

                            {/* Academic Credentials */}
                            <div className="form-dropdown">
                                <h3>Academic Credentials</h3>
                                <select 
                                    value={selectedAcademicCredentials} 
                                    onChange={handleAcademicCredentialsChange} 
                                    className="form-select"
                                    style={{
                                        border: errors.academicCredentials ? '2px solid var(--danger-color)' : '1px solid var(--border-color)'
                                    }}
                                >
                                    <option value="">Select Academic Credentials</option>
                                    <option value="diploma">Diploma</option>
                                    <option value="associate-degree">Associate Degree</option>
                                    <option value="bachelors-degree">Bachelor's Degree</option>
                                    <option value="masters-degree">Master's Degree</option>
                                    <option value="professional-degree">Professional Degree</option>
                                    <option value="doctoral-degree">Doctoral Degree</option>
                                    <option value="certificate">Certificate</option>
                                    <option value="none">None</option>
                                    <option value="other">Other</option>
                                </select>
                                {errors.academicCredentials && (
                                    <p className="error" style={{
                                        background: 'rgba(239, 68, 68, 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: 'var(--border-radius)',
                                        marginTop: '0.5rem'
                                    }}>
                                        {errors.academicCredentials}
                                    </p>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div style={{
                                display: 'flex', 
                                gap: '1rem', 
                                marginTop: '2rem',
                                justifyContent: 'center'
                            }}>
                                <button 
                                    type="button"
                                    onClick={handleSubmit} 
                                    className="btn btn-primary btn-lg"
                                    style={{minWidth: '150px'}}
                                >
                                    Submit Application
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => toggleForm(false)} 
                                    className="btn btn-outline"
                                    style={{minWidth: '150px'}}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        )
    )
}