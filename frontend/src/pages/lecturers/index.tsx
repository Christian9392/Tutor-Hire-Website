import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { Course } from "../../types/course";
import { useData } from "../../context/DataContext";
import Section from "@/components/Section";
import applicationService from "@/services/applicationService";
import { Application } from "../../types/application";

export default function Lecturers() {

    // State hooks
    const [applications, setApplications] = useState<Application[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [filterBy, setFilterBy] = useState<string>('name');
    const [sortBy, setSortBy] = useState<string>('');
    const [showFilters, setShowFilters] = useState<boolean>(false);
    const [applicantFilter, setApplicantFilter] = useState<string>('most-chosen');
    const [showAvailabilityFilter, setAvailabilityFilter] = useState<boolean>(false);
    const [sortByAvailabilities, setSortByAvailabilites] = useState<string>('');
    const [sortByRoleType, setSortByRoleType] = useState<string>(''); 

    // Context initializations
    const { currentUser } = useAuth();

const fetchApplicants = useCallback(async () => { 
    try {
      const allApplications: Application[] = await applicationService.getAllApplications();
      setApplications(allApplications);
    } catch (error) {
      console.error("Error fetching applications", error);
    }
  }, []);

    // Update course list on mount
    const [courses, setCourses] = useState<Course[]>([]);
    const coursesRaw = useData();
    useEffect(() => {
        setCourses(coursesRaw.courses);
    }, [coursesRaw])
    
    // Make sure allAplicants stay constant
    useEffect(() => {
        fetchApplicants();
    }, [fetchApplicants])
    

    // Validation functions for all user inputs
    const validateSearch = (input: string) => {
        if (input.length >= 0 && input.length <= 50) {
            return true;
        }
        return false;
    }

    const validateApplicantFilter = (filter: string) => {
        if (filter) {
            return true;
        }
        return false;
    }

    const validateSortChange = (sortName: string) => {
        if (sortName === "availability") {
            return true;
        }
        return false;
    }

    const validateRanking = (rank: number) => {
        if (rank >= 0 && rank <= applications.length) {
            return true;
        }
        return false;
    }

    const validateComment = (comment: string) => {
        if (comment.length >= 0 && comment.length <= 1000) {
            return true
        }
        return false;
    }

    // handle course selection
    const handleCourseChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedCourse(event.target.value);
    };

    // handle search input changes
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(validateSearch(event.target.value)) {
            setSearchTerm(event.target.value);
        }
    };

    // handle filter type changes
    const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setFilterBy(event.target.value);
    };

    // handle sort changes
    const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        // Show availability form if user chooses to sort by availability
        setAvailabilityFilter(validateSortChange("availability"))
        setSortBy(event.target.value);
    };

    const handleSortByAvailabilities = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSortByAvailabilites(event.target.value);
    }

    const handleApplicantFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        if (validateApplicantFilter(event.target.value)) {
            setApplicantFilter(event.target.value);
        }
    }

    const handleRoleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSortByRoleType(event.target.value);
    }

    //get course object based on course code
    const getCurrentCourse = () => {
        return courses.find(course => course.course_code === selectedCourse);
    };

    // show advanced filters
    const handleShowFilters = (value: boolean) => {
        setShowFilters(value);
    }

    // filter applicants based on selected course and search term
    const getFilteredApplicants = () => {
        if (selectedCourse === 'all') {
            let allCourseApplicants = applications;

            if (searchTerm) {
                allCourseApplicants = allCourseApplicants.filter(applicant => {
                    if (filterBy === 'name') {
                        return applicant.candidate.user.username?.toLowerCase().includes(searchTerm.toLowerCase());
                    }
                    else if (filterBy === 'skills') {
                        return applicant.skills.toLowerCase().includes(searchTerm.toLowerCase());
                    }
                    else if (filterBy === 'availability') {
                        return applicant.availability.toLowerCase().includes(searchTerm.toLowerCase());
                    }
                    else if (filterBy === 'course') {
                        const course = courses.find(c => c.course_code === applicant.course.course_code);
                        return course?.name.toLowerCase().includes(searchTerm.toLowerCase());
                    }
                    return true;
                });
            }

            // Sort by availability
            if (sortByAvailabilities === 'part-time' || sortByAvailabilities === 'full-time') {
                allCourseApplicants.sort((a, b) => {
                    if (a.availability === sortByAvailabilities) {
                        return -1
                    }
                    if (b.availability === sortByAvailabilities) {
                        return 1;
                    }
                    return 0;
                });
            }
            // Sort by course name
            if (sortBy === 'course-name') { 
                allCourseApplicants.sort((a, b) => {
                    const courseA = courses.find(c => c.course_code === a.course.course_code)?.name || '';
                    const courseB = courses.find(c => c.course_code === b.course.course_code)?.name || '';
                return courseA.localeCompare(courseB);
                });
            }

            if (sortByRoleType === 'lab-assistant' || sortByRoleType === 'tutor') {
                allCourseApplicants.sort((a, b) => {
                    if (a.role_type === sortByRoleType) {
                        return -1;
                    }
                    if (b.role_type === sortByRoleType) {
                        return 1;
                    }
                    return 0;
                })
            }
            return allCourseApplicants;
        }

        if (!selectedCourse) {
            return [];
        }

        const currentCourse = getCurrentCourse();
        if (!currentCourse) {
            return [];
        }

        //get applicants for the selected course
        let applicantTutors = applications.filter(applicant =>
            applicant.course.course_code === getCurrentCourse()?.course_code
        );

        if (searchTerm) {
            applicantTutors = applicantTutors.filter(applicant => {
                if (filterBy === 'name') {
                    return applicant.candidate.user.username?.toLowerCase().includes(searchTerm.toLowerCase());
                } else if (filterBy === 'skills') {
                    return applicant.skills.toLowerCase().includes(searchTerm.toLowerCase());
                } else if (filterBy === 'availability') {
                    return applicant.availability.toLowerCase().includes(searchTerm.toLowerCase());
                } else if (filterBy === 'course' && selectedCourse) {
                    const course = courses.find(c => c.course_code === selectedCourse);
                    return course?.name.toLowerCase().includes(searchTerm.toLowerCase());
                }
                return true;
            });
        }

        // Sort by availability
        if (sortByAvailabilities === 'part-time' || sortByAvailabilities === 'full-time') {
            applicantTutors.sort((a, b) => {
                if (a.availability === sortByAvailabilities) {
                    return -1;
                } 
                if (b.availability === sortByAvailabilities) {
                    return 1;
                }
                return 0;
            });
        }

        return applicantTutors;
    };
    const filteredApplicants = getFilteredApplicants();

    // DI part, applicants by most, least and none selected
    const getMostChosenApplicants = () => {
        // Count the number of times each applicant has been selected
        const applicantsWithSelectionCount = applications.map(applicant => {
            const timesChosen = applicant.applicationReviews.filter(review => review.selected === true).length;
            return {
                ...applicant,
                timesChosen
            };
        });

        // Sort applicants by the number of times they were selected (descending)
        const sortedApplicants = applicantsWithSelectionCount.sort((a, b) => b.timesChosen - a.timesChosen);
        return sortedApplicants;
    };

    const getLeastChosenApplicants = () => {
        // Count the number of times each applicant has been selected
        const applicantsWithSelectionCount = applications.map(applicant => {
            const timesChosen = applicant.applicationReviews.filter(review => review.selected === true).length;
            return {
                ...applicant,
                timesChosen
            };
        });

        // Sort applicants by the number of times they were selected (ascending)
        const sortedApplicants = applicantsWithSelectionCount.sort((a, b) => a.timesChosen - b.timesChosen);
        return sortedApplicants;
    };

    const getNotSelectedApplicants = () => {
        // Filter applicants who were never selected (i.e., timesChosen === 0)
        return applications.filter(applicant => {
            const timesChosen = applicant.applicationReviews.filter(review => review.selected === true).length;
            return timesChosen === 0;
        });
    };

    // Example usage
    const mostChosenApplicants = getMostChosenApplicants();
    const leastChosenApplicants = getLeastChosenApplicants();
    const notSelectedApplicants = getNotSelectedApplicants();

    const [reviewUserIdIndex, setReviewuserIdIndex] = useState<number>(0);
     const findReviewUserId = () => {
        filteredApplicants.forEach(applicant => {
            let idx = -1;
            applicant.applicationReviews.forEach(review => {
                idx++;
                if (review.lecturer.user.username === currentUser?.username) {
                    setReviewuserIdIndex(idx)
                }
                
            });
        });
    }

    useEffect(() => {
        findReviewUserId()
    }, [])
  

    
    return (
        currentUser?.userRole !== "Lecturer" ? ( 
            <div className="main">
                <div className="section" style={{textAlign: 'center', padding: '3rem'}}>
                    <h2 style={{color: 'var(--danger-color)', marginBottom: '1rem'}}>Access Denied</h2>
                    <p>Please sign in as a lecturer to view this page</p>
                </div>
            </div> 
        ) :
        (
        <div className="main">
            {/* Header Section */}
            <div className="hero-section" style={{marginBottom: '2rem'}}>
                <h1 className="hero-subtitle">Lecturer Dashboard</h1>
                <p className="hero-description">
                    Manage and review tutor applications for your courses. Search, filter, and select the best candidates.
                </p>
            </div>

            {/* Dashboard Controls */}
            <div className="lecturers-grid" style={{gridTemplateColumns: '1fr', gap: '1.5rem', marginBottom: '2rem'}}>
                <Section title="Course Selection & Filters">
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem'}}>
                        <div className="form-dropdown">
                            <h3>Select a Course</h3>
                            <select value={selectedCourse} onChange={handleCourseChange} className="form-select">
                                <option value="">Select a Course</option>
                                <option value="all">All applicants</option>
                                {courses.map(course => (
                                    <option key={course.course_code} value={course.course_code}>
                                        {course.course_code} - {course.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        <div style={{display: 'flex', alignItems: 'flex-end'}}>
                            <button 
                                onClick={() => handleShowFilters(!showFilters)} 
                                className={`btn ${showFilters ? 'btn-secondary' : 'btn-primary'}`}
                                style={{width: '100%', height: '48px'}}
                            >
                                {showFilters ? 'Hide Advanced Filters' : 'Show Advanced Filters'}
                            </button>
                        </div>
                    </div>

                    {showFilters && (
                        <div className="filters" style={{
                            background: 'var(--light-bg)', 
                            padding: '1.5rem', 
                            borderRadius: 'var(--border-radius)', 
                            border: '1px solid var(--border-color)',
                            marginTop: '1rem'
                        }}>
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem'}}>
                                <div className="form-dropdown">
                                    <h3>Search Criteria</h3>
                                    <select value={filterBy} onChange={handleFilterChange} className="form-select">
                                        <option value="">Select a Filter</option>
                                        <option value="name">Search by Name</option>
                                        <option value="skills">Search by Skills</option>
                                        <option value="availability">Search by Availability</option>
                                        <option value="course">Search by Course Name</option>
                                        <option value="tutor">Tutor</option>
                                        <option value="lab-assistant">Lab Assistant</option>
                                    </select>

                                    {filterBy && (
                                        <div className="form-text" style={{marginTop: '0.5rem'}}>
                                            <input 
                                                type="text" 
                                                placeholder={`Enter ${filterBy} keywords...`}
                                                value={searchTerm}
                                                onChange={handleSearchChange}
                                                style={{borderRadius: 'var(--border-radius)'}}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="form-dropdown">
                                    <h3>Sort Options</h3>
                                    <select value={sortBy} onChange={handleSortChange} className="form-select">
                                        <option value="">No Sorting</option>
                                        <option value="course-name">Sort by Course Name</option>
                                        <option value="availability">Sort by Availability</option>
                                    </select>

                                    {selectedCourse !== "all" && selectedCourse && sortBy === "course-name" && (
                                        <p className="error" style={{marginTop: '0.5rem', fontSize: '0.9rem'}}>
                                            Note: Course sorting works best with "All applicants" selected
                                        </p>
                                    )}

                                    {showAvailabilityFilter && (
                                        <div style={{marginTop: '1rem'}}>
                                            <div className="form-dropdown">
                                                <h3>Availability Filter</h3>
                                                <select value={sortByAvailabilities} onChange={handleSortByAvailabilities} className="form-select">
                                                    <option value="">All Availabilities</option>
                                                    <option value="part-time">Part Time</option>
                                                    <option value="full-time">Full Time</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </Section>
            </div>
            
            {/* Applicants Results */}
            {selectedCourse && (
                <Section title={`Applicants for ${selectedCourse === 'all' ? 'All Courses' : selectedCourse}`}> 
                    <div style={{marginBottom: '1rem'}}>
                        {filterBy && (
                            <div style={{
                                display: 'inline-block', 
                                background: 'var(--info-color)', 
                                color: 'white', 
                                padding: '0.25rem 0.75rem', 
                                borderRadius: '15px', 
                                fontSize: '0.9rem',
                                marginRight: '0.5rem'
                            }}>
                                Filtered by: {filterBy}
                            </div>
                        )}
                        {sortBy && (
                            <div style={{
                                display: 'inline-block', 
                                background: 'var(--secondary-color)', 
                                color: 'white', 
                                padding: '0.25rem 0.75rem', 
                                borderRadius: '15px', 
                                fontSize: '0.9rem'
                            }}>
                                Sorted by: {sortBy}
                            </div>
                        )}
                    </div>

                    {filteredApplicants.length > 0 ? (
                        <div className="applicants-list" style={{display: 'grid', gap: '1rem'}}>
                            {filteredApplicants.map(applicant => {
                            const lecturerReview = applicant.applicationReviews.find(
                                (review) => review.lecturer.user.username === currentUser?.username
                            );
                                 const hasReviewed = !!lecturerReview;
                                return (
                                    <div 
                                        key={applicant.application_id}
                                        className="section"
                                        style={{
                                            border: hasReviewed ? '2px solid var(--success-color)' : '1px solid var(--border-color)',
                                            position: 'relative',
                                            transition: 'var(--transition)'
                                        }}
                                    >
                                        {/* Status Badge */}
                                        <div style={{
                                            position: 'absolute',
                                            top: '1rem',
                                            right: '1rem',
                                            background: hasReviewed ? 'var(--success-color)' : 'var(--text-light)',
                                            color: 'white',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '15px',
                                            fontSize: '0.8rem',
                                            fontWeight: 'bold'
                                        }}>
                                            {hasReviewed ? 'REVIEWED' : 'PENDING'}
                                        </div>

                                        {/* Applicant Header */}
                                        <div style={{marginBottom: '1rem', paddingRight: '100px'}}>
                                            <h3 style={{
                                                fontSize: '1.25rem', 
                                                marginBottom: '0.5rem',
                                                color: 'var(--primary-color)'
                                            }}>
                                                {applicant.candidate.user.username}
                                            </h3>
                                            
                                            {selectedCourse === "all" && (
                                                <div style={{
                                                    background: 'var(--primary-color)', 
                                                    color: 'white', 
                                                    padding: '0.25rem 0.75rem', 
                                                    borderRadius: '15px', 
                                                    fontSize: '0.9rem',
                                                    display: 'inline-block',
                                                    marginBottom: '0.5rem'
                                                }}>
                                                    Course: {courses.find(c => c.course_code === applicant.course.course_code)?.name}
                                                </div>
                                            )}
                                        </div>

                                        {/* Applicant Details Grid */}
                                        <div style={{
                                            display: 'grid', 
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                                            gap: '1rem',
                                            marginBottom: '1.5rem'
                                        }}>
                                            <div>
                                                <p style={{marginBottom: '0.5rem'}}>
                                                    <strong>Email:</strong> {applicant.candidate.user.email}
                                                </p>
                                                <p style={{marginBottom: '0.5rem'}}>
                                                    <strong>Availability:</strong> 
                                                    <span style={{
                                                        background: applicant.availability === 'full-time' ? 'var(--success-color)' : 'var(--warning-color)',
                                                        color: 'white',
                                                        padding: '0.2rem 0.5rem',
                                                        borderRadius: '10px',
                                                        fontSize: '0.8rem',
                                                        marginLeft: '0.5rem'
                                                    }}>
                                                        {applicant.availability}
                                                    </span>
                                                </p>
                                            </div>
                                            
                                            <div>
                                                <p style={{marginBottom: '0.5rem'}}>
                                                    <strong>Academic Credentials:</strong> {applicant.academic_credentials}
                                                </p>
                                                <p style={{marginBottom: '0.5rem'}}>
                                                    <strong>Role Type:</strong>
                                                    <span style={{
                                                        background: applicant.role_type === 'tutor' ? 'var(--info-color)' : 'var(--secondary-color)',
                                                        color: 'white',
                                                        padding: '0.2rem 0.5rem',
                                                        borderRadius: '10px',
                                                        fontSize: '0.8rem',
                                                        marginLeft: '0.5rem'
                                                    }}>
                                                        {applicant.role_type}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Skills Section */}
                                        <div style={{
                                            background: 'var(--light-bg)',
                                            padding: '1rem',
                                            borderRadius: 'var(--border-radius)',
                                            marginBottom: '1.5rem'
                                        }}>
                                            <strong>Skills:</strong>
                                            <p style={{marginTop: '0.5rem', lineHeight: '1.5'}}>{applicant.skills}</p>
                                        </div>

                                        {/* Review Section */}
                                        {hasReviewed ? (
                                            <div style={{
                                                background: 'rgba(16, 185, 129, 0.1)',
                                                border: '1px solid var(--success-color)',
                                                padding: '1rem',
                                                borderRadius: 'var(--border-radius)'
                                            }}>
                                                <h4 style={{color: 'var(--success-color)', marginBottom: '0.75rem'}}>
                                                    Your Review
                                                </h4>
                                                <p style={{marginBottom: '0.5rem'}}>
                                                    <strong>Comment:</strong> {applicant.applicationReviews[reviewUserIdIndex].comment}
                                                </p>
                                                <p style={{marginBottom: '1rem'}}>
                                                    <strong>Ranking:</strong> {applicant.applicationReviews[reviewUserIdIndex].ranking}
                                                </p>
                                                <a 
                                                    href={`/lecturers/${lecturerReview.application_review_id}/edit`}
                                                    className="btn btn-secondary"
                                                    style={{textDecoration: 'none'}}
                                                >
                                                    Edit Review
                                                </a>
                                            </div>
                                        ) : (
                                            <div style={{
                                                background: 'rgba(107, 114, 128, 0.1)',
                                                border: '1px solid var(--text-light)',
                                                padding: '1rem',
                                                borderRadius: 'var(--border-radius)',
                                                textAlign: 'center'
                                            }}>
                                                <h4 style={{color: 'var(--text-light)', marginBottom: '0.75rem'}}>
                                                    No Review Yet
                                                </h4>
                                                <p style={{marginBottom: '1rem', color: 'var(--text-light)'}}>
                                                    Create a review to select this candidate
                                                </p>
                                                <a 
                                                    href={`/lecturers/${applicant.application_id}/create`}
                                                    className="btn btn-primary"
                                                    style={{textDecoration: 'none'}}
                                                >
                                                    Create Review
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div style={{
                            textAlign: 'center', 
                            padding: '3rem',
                            background: 'var(--light-bg)',
                            borderRadius: 'var(--border-radius)',
                            color: 'var(--text-light)'
                        }}>
                            <h3>No applicants found</h3>
                            <p>Try adjusting your search criteria or selecting a different course.</p>
                        </div>
                    )}
                </Section>
            )}

            {/* Visual Representation Section */}
            <Section title="Applicant Analytics">
                <p className="main-p1">Visual representation of applicant popularity and selection statistics</p>
                
                <div className="form-dropdown" style={{maxWidth: '300px', marginBottom: '2rem'}}>
                    <h3>View Applicants By</h3>
                    <select value={applicantFilter} onChange={handleApplicantFilterChange} className="form-select">
                        <option value="most-chosen">Most Chosen</option>
                        <option value="least-chosen">Least Chosen</option>
                        <option value="not-chosen">Not Selected</option>
                    </select>
                </div>

                {applicantFilter === 'most-chosen' && (
                    <div>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--success-color)'}}>
                            Most Popular Applicants
                        </h3>
                        <div style={{display: 'grid', gap: '1rem'}}>
                            {mostChosenApplicants.map((applicant, index) => (
                                <div className="section" key={applicant.application_id} style={{
                                    border: index < 3 ? '2px solid var(--success-color)' : '1px solid var(--border-color)',
                                    position: 'relative'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: index < 3 ? 'var(--success-color)' : 'var(--text-light)',
                                        color: 'white',
                                        padding: '0.5rem',
                                        borderRadius: '50%',
                                        fontWeight: 'bold',
                                        minWidth: '40px',
                                        textAlign: 'center'
                                    }}>
                                        #{index + 1}
                                    </div>
                                    <div style={{paddingRight: '60px'}}>
                                        <div style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 'bold',
                                            color: 'var(--primary-color)',
                                            marginBottom: '0.5rem'
                                        }}>
                                            Selected {applicant.timesChosen} time{applicant.timesChosen !== 1 ? 's' : ''}
                                        </div>
                                        <h4 style={{marginBottom: '0.75rem'}}>{applicant.candidate.user.username}</h4>
                                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem'}}>
                                            <p><strong>Availability:</strong> {applicant.availability}</p>
                                            <p><strong>Credentials:</strong> {applicant.academic_credentials}</p>
                                            <p><strong>Email:</strong> {applicant.candidate.user.email}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {applicantFilter === 'least-chosen' && (
                    <div>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--warning-color)'}}>
                            Least Selected Applicants
                        </h3>
                        <div style={{display: 'grid', gap: '1rem'}}>
                            {leastChosenApplicants.map(applicant => (
                                <div className="section" key={applicant.application_id} style={{
                                    border: '1px solid var(--warning-color)',
                                    position: 'relative'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'var(--warning-color)',
                                        color: 'white',
                                        padding: '0.5rem',
                                        borderRadius: '50%',
                                        fontWeight: 'bold',
                                        minWidth: '40px',
                                        textAlign: 'center'
                                    }}>
                                        {applicant.timesChosen}
                                    </div>
                                    <div style={{paddingRight: '60px'}}>
                                        <div style={{
                                            fontSize: '1.2rem',
                                            fontWeight: 'bold',
                                            color: 'var(--warning-color)',
                                            marginBottom: '0.5rem'
                                        }}>
                                            Selected {applicant.timesChosen} time{applicant.timesChosen !== 1 ? 's' : ''}
                                        </div>
                                        <h4 style={{marginBottom: '0.75rem'}}>{applicant.candidate.user.username}</h4>
                                        <p><strong>Email:</strong> {applicant.candidate.user.email}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {applicantFilter === 'not-chosen' && (
                    <div>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--danger-color)'}}>
                            Unselected Applicants
                        </h3>
                        {notSelectedApplicants.length > 0 ? (
                            <div style={{display: 'grid', gap: '1rem'}}>
                                {notSelectedApplicants.map(applicant => (
                                    <div className="section" key={applicant.application_id} style={{
                                        border: '1px solid var(--danger-color)',
                                        background: 'rgba(239, 68, 68, 0.05)'
                                    }}>
                                        <h4 style={{marginBottom: '0.75rem', color: 'var(--danger-color)'}}>
                                            {applicant.candidate.user.username}
                                        </h4>
                                        <p><strong>Email:</strong> {applicant.candidate.user.email}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{
                                textAlign: 'center',
                                padding: '3rem',
                                background: 'var(--light-bg)',
                                borderRadius: 'var(--border-radius)',
                                color: 'var(--success-color)'
                            }}>
                                <h3>Excellent!</h3>
                                <p>All applicants have been selected by at least one lecturer.</p>
                            </div>
                        )}
                    </div>
                )}
            </Section>
        </div>
        )
    );
}