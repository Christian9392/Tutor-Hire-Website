import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { Course } from "../types/course";
import candidateService from '../services/candidateService';

export default function Candidates() {

    // Intialize contexts
    const {currentUser} = useAuth();
    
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

    // Get list of courses and navigation
    const [courses, setCourses] = useState<Course[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handle success message and redirection
    const [successMessage, setSuccessMessage] = useState<string>("");
    const showSuccessMessage = () => {
        setSuccessMessage("Application submitted successfully!");
        setFormActive(false);
        
        // Reset form and redirect after delay
        setTimeout(() => {
            setSuccessMessage("");
        }, 3000);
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
        setSelectedRole(event.target.value as "tutor" | "lab-assistant");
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


    // Validate course code is not null or empty
    const validateCourseCode = (code: string) => {
        return code ? true : false
    };

    // Validate role can only be "tutor" or "lab-assistant"
    const validateRoleType = (role: string) => {
        return (role === "tutor" || role === "lab-assistant");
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
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Reset errors
        setErrors({
            courseCode: "", 
            roleType: "", 
            previousRoles: "", 
            availability: "", 
            skills: "", 
            academicCredentials: ""
        });

        // Validate all user inputs
        if (!validateCourseCode(selectedCourse)) {
            setErrors(prev => ({...prev, courseCode: "Please select a course"}));
            return;
        }
        if (!validateRoleType(selectedRole)) {
            setErrors(prev => ({...prev, roleType: "Please select a role"}));
            return;
        }
        if (!validatePreviousRole(previousRoles)) {
            setErrors(prev => ({...prev, previousRoles: "Please enter any previous roles"}));
            return;
        }
        if (!validateAvailability(selectedAvailability)) {
            setErrors(prev => ({...prev, availability: "Please select an availability"}));
            return;
        }
        if (!validateSkills(skills)) {
            setErrors(prev => ({...prev, skills: "Please provide any skills you have"}));
            return;
        }
        if (!validateAcademicCredentials(selectedAcademicCredentials)) {
            setErrors(prev => ({...prev, academicCredentials: "Please select your academic credentials"}));
            return;
        }
        
        try {
            setIsSubmitting(true);
            
            const applicationData = {
                applicantId: '',
                candidateID: currentUser?.user_id || 'unknown',
                candidateName: currentUser?.name || 'Unknown',
                candidateEmail: currentUser?.email || 'no-email@example.com',
                courseCode: selectedCourse,
                roleType: selectedRole as 'tutor' | 'lab-assistant',
                previousRoles: previousRoles,
                availability: selectedAvailability as 'full-time' | 'part-time',
                skills: skills,
                academicCredentials: selectedAcademicCredentials,
                timesChosen: 0,
                selected: {},
                ranking: {},
                comments: {}
            };

            // Submit application through API service
            await candidateService.submitApplication(applicationData);
            showSuccessMessage();
            
            // Reset form
            setSelectedCourse('');
            setSelectedRole('');
            setPreviousRoles('');
            setSelectedAvailability('');
            setSkills('');
            setSelectedAcademicCredentials('');
            
        } catch (error: any) {
            console.error('Error submitting application:', error);
            const errorMessage = error.response?.data?.message || 'Failed to submit application';
            setErrors(prev => ({...prev, submit: errorMessage}));
        } finally {
            setIsSubmitting(false);
        }
    };

    // Fetch courses on component mount
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const availableCourses = await candidateService.getAvailableCourses();
                setCourses(availableCourses);
            } catch (error) {
                console.error('Error fetching courses:', error);
                setErrors(prev => ({...prev, courseCode: "Failed to load courses"}));
            }
        };
        
        fetchCourses();
    }, []);

    if (user?.roleInfo !== "Candidate") {
        return <div>Please login as a Candidate to use this webpage</div>;
    }

    if (successMessage) {
        return (
            <div className="main">
                <h1 className="main-h1">Candidate Dashboard</h1>
                <div className="success-message">
                    {successMessage}
                </div>
            </div>
        );
    }

    return (
        <div className="main">  
            <h1 className="main-h1">Candidate Dashboard</h1>
            
            {!formActive ? (
                // Show the apply button when form is not active
                <div className="section">
                    <p className="main-p1">
                        Welcome to the Candidate Dashboard. <br/> 
                        Here you can create applications for tutor or lab-assistant based roles
                    </p>
                    <button 
                        onClick={() => setFormActive(true)} 
                        className="btn btn-primary"
                    >
                        Create Application
                    </button>
                </div>
            ) : (
                // Show the application form when form is active
                <div className="section">
                    <div className="form-dropdown">
                        <h3>Available courses</h3>
                        <select 
                            value={selectedCourse} 
                            onChange={handleCourseChange} 
                            className="form-select"
                        >
                            <option value="">Select a Course</option>
                            {courses.map(course => (
                                <option key={course.code} value={course.code}>
                                    {course.code} - {course.name}
                                </option>
                            ))}
                        </select>
                        {errors.courseCode && <p className="error">{errors.courseCode}</p>}
                    </div>

                    <div className="form-dropdown">
                        <h3>Select a role</h3>
                        <select 
                            value={selectedRole} 
                            onChange={handleRoleChange} 
                            className="form-select"
                        >
                            <option value="">Select a role</option>
                            <option value="tutor">Tutor</option>
                            <option value="lab-assistant">Lab Assistant</option>
                        </select>
                        {errors.roleType && <p className="error">{errors.roleType}</p>}
                    </div>

                    <div className="form-text">
                        <h3>Describe any roles you have had previously</h3>
                        <textarea 
                            id="previous-roles" 
                            value={previousRoles} 
                            rows={3} 
                            onChange={handlePreviousRoleChange}
                            className="form-textarea"
                        />
                        {errors.previousRoles && <p className="error">{errors.previousRoles}</p>}
                    </div>

                    <div className="form-dropdown">
                        <h3>Availabilities</h3>
                        <select 
                            value={selectedAvailability} 
                            onChange={handleAvailabilityChange} 
                            className="form-select"
                        >
                            <option value="">Select an Availability</option>
                            <option value="part-time">Part Time</option>
                            <option value="full-time">Full Time</option>
                        </select>
                        {errors.availability && <p className="error">{errors.availability}</p>}
                    </div>

                    <div className="form-text">
                        <h3>Describe any skills you have</h3>
                        <textarea 
                            id="skills" 
                            value={skills} 
                            rows={3} 
                            onChange={handleSkillsChange}
                            className="form-textarea"
                        />
                        {errors.skills && <p className="error">{errors.skills}</p>}
                    </div>

                    <div className="form-dropdown">
                        <h3>Academic Credentials</h3>
                        <select 
                            value={selectedAcademicCredentials} 
                            onChange={handleAcademicCredentialsChange} 
                            className="form-select"
                        >
                            <option value="">Select Academic Credentials</option>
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

                    <div className="form-actions">
                        <button 
                            type="button"
                            onClick={handleSubmit} 
                            className="btn btn-primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Application'}
                        </button>
                        
                        <button 
                            type="button"
                            onClick={() => toggleForm(false)} 
                            className="btn btn-secondary"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}