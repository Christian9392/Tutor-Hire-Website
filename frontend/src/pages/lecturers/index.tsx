import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Course } from "../../types/course";
import { useData } from "../../context/DataContext";
import Section from "@/components/Section";
import applicationService from "@/services/applicationService";
import { Application } from "../../types/application";
import userService from "@/services/userService";
import { Link } from "react-router-dom";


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

    // Context initializations
    const { currentUser } = useAuth();
    // const { applicants: allApplicants, updateApplicant } = useData();


    const fetchApplicants = async () => {
        try {

            // first fetch all applications
            const allApplications: Application[] =  await applicationService.getAllApplications()
            setApplications(allApplications);
        

        } catch (error) {
            console.log("error fetching applications", error)
        }
    }

    // Update course list on mount
    const [courses, setCourses] = useState<Course[]>([]);
    const coursesRaw = useData();
    useEffect(() => {
        setCourses(coursesRaw.courses);
    }, [coursesRaw])
    
    // Make sure allAplicants stay constant
    useEffect(() => {
        fetchApplicants();
    }, [])
    

    // Validation functions for all user inputs
    // NOTE: Some user inputs cant be validation tested since the JSX code requires the conditional operator.
    // - For example if x ? a : b, we cannot validate a to be true or false otherwise it will mess with rendering b

    // Check that what the user inputs is between 0 and 50
    const validateSearch = (input: string) => {
        if (input.length >= 0 && input.length <= 50) {
            return true;
        }
        return false;
    }

    // Check that filter is not null or empty
    const validateApplicantFilter = (filter: string) => {
        if (filter) {
            return true;
        }
        return false;
    }

    // Check that sort change is of type availability
    const validateSortChange = (sortName: string) => {
        if (sortName === "availability") {
            return true;
        }
        return false;
    }

    // Check that the rank can only be between 1 and total applicants for this course
    // const validateRanking = (rank: number) => {
    //     if (rank >= 0 && rank <= applicants.length) {
    //         return true;
    //     }
    //     return false;
    // }

    // Validate that the user input isnt too long or negative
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

    // // Get lecturer name based on given id
    // const getLecturerName = (id: string) => {
    //     const currentLecturer = UserList.find(user => user.id === id);
    //     return currentLecturer?.name;
    // }

    // // Toggles when user selects an applicant to increase/decrease timesChosen
    // const toggleApplicantSelection = (id: string) => {
    //     if (!currentUser?.user_id) {
    //       return;
    //     }
        
    //     const currentApplicant = allApplicants.find(app => app.applicantID === id);
    //     if (currentApplicant) {
    //         const newSelected = !(currentApplicant.selected)[currentUser?.user_id];
    //         const updatedSelected = { ...currentApplicant.selected, [currentUser?.user_id]: newSelected };
            
    //         // Add/Decrease timesChosen based on user input (newSelected)
    //         let newTimesChosen = currentApplicant.timesChosen + (newSelected ? 1 : -1);

    //         // ensure timesChosen stays above 0
    //         if(newTimesChosen < 0) {
    //             newTimesChosen = 0;
    //         }
            
    //         updateApplicant(id, {
    //             selected: updatedSelected,
    //             timesChosen: newTimesChosen
    //         });
    //     }
    // };

    //   // Update ranking based on user input
    // const updateRanking = (id: string, ranking: number) => {
    //     if (!currentUser?.user_id) {
    //       return;
    //     }
        
    //     // Validate the input first
    //     if (validateRanking(ranking)) {
    //         setApplicants(applicants.map(applicant => 
    //             applicant.applicantID === id ? {
    //             ...applicant,
    //             ranking: { ...applicant.ranking, [currentUser?.user_id]: ranking },
    //         } : applicant));
                
    //         // Update applicants ranking
    //         const currentApplicant = applicants.find(app => app.applicantID === id);
    //         updateApplicant(id, { ranking: { ...currentApplicant?.ranking, [currentUser?.user_id]: ranking } });
    //     }
    // };
    
    // // Update comments
    // const updateComments = (id: string, comment: string) => {
    //     if (!currentUser?.user_id) {
    //       return;
    //     }
        
    //     // Validate the input first
    //     if (validateComment(comment)) {
    //         setApplicants(applicants.map(applicant =>
    //             applicant.applicantID === id ? {
    //               ...applicant,
    //               comments: { ...applicant.comments, [currentUser?.user_id]: comment },
    //             } : applicant
    //         ));
    //         const currentApplicant = applicants.find(app => app.applicantID === id);
    //         updateApplicant(id, { comments: { ...currentApplicant?.comments, [currentUser?.user_id]: comment } });
    //     }
    // };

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

    // const findReviewUserId = (applicant: Application): number => {
    //     let idx = -1;
    //     applicant.applicationReviews.forEach(review => {
    //         console.log("A", review.lecturer.user.username);
    //         console.log("B", currentUser?.username)
    //         // console.log(currentUser)
    //         idx++;
    //         if (review.lecturer.user.username === currentUser?.username) {
    //             console.log("SAME")
    //             console.log(idx)
    //             setReviewuserIdIndex(idx)
    //             return (idx)
    //         }
            
    //     });
    //     return -1
    // }

     const findReviewUserId = () => {
        filteredApplicants.forEach(applicant => {
            let idx = -1;
            applicant.applicationReviews.forEach(review => {
                console.log("A", review.lecturer.user.username);
                console.log("B", currentUser?.username)
                // console.log(currentUser)
                idx++;
                if (review.lecturer.user.username === currentUser?.username) {
                    console.log("SAME")
                    console.log(idx)
                    setReviewuserIdIndex(idx)
                }
                
            });
        });
    }

    useEffect(() => {
        findReviewUserId()
    }, [])
    // filteredApplicants.forEach(applicant => {

    //     // console.log("C")
    //     applicant.applicationReviews.forEach(review => {
    //         console.log("A", review.lecturer.user.username);
    //         console.log("B", currentUser?.username)
    //         // console.log(currentUser)

    //     });
    //     console.log("C")
    // });

    
    return (
        currentUser?.userRole !== "Lecturer" ? ( <div> Please sign in as a lecturer to view this page </div> ) :
        (
        <div className="main">
            <div className="lecturers-grid">
                <Section title="Lecturer Dashboard">
                    <p className="main-p1"> Welcome to the Lecturer Dashboard. <br/> Here you can view and manage applicants.
                    <br/>Search for applicants by selecting a course</p>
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
                    
                    <p>Sort applicants by filters</p>
                    <button onClick={() => handleShowFilters(!showFilters)} className="btn">
                        {showFilters ? 'Hide Filters' : 'Show Filters'}
                    </button>

                    {showFilters && (

                        <div className="filters">
                            <div className="section">
                                <div className="form-dropdown">
                                    <h3>Search an applicant by Course, Name, Availability or Skills</h3>
                                    <select value={filterBy} onChange={handleFilterChange} className="form-select">
                                        <option value="">Select a Filter</option>
                                        <option value="name">Search by Name</option>
                                        <option value="skills">Search by Skills</option>
                                        <option value="availability">Search by Availability</option>
                                        <option value="course">Search by Course Name</option>
                                    </select>

                                    <div className="form-text">
                                        {filterBy && (<input type="text" placeholder="Filter results by keywords..." value={searchTerm}onChange={handleSearchChange}/>)}
                                    </div>
                                </div>
                            </div>

                            <div className="section">
                                <div className="form-dropdown">
                                    <h3>Sort an applicant by course name or availability</h3>
                                    <select value={sortBy} onChange={handleSortChange} className="form-select">
                                        <option value="">No Sorting</option>
                                        <option value="course-name">Sort by Course Name</option>
                                        <option value="availability">Sort by Availability</option>
                                    </select>

                                    {selectedCourse !== "all" && (<p className="error">Note: Sorting by course name only works when you select &quotAll; applicants&quot; under &quot;Select a Course&quot;</p>)}
                                </div>
                            
                                {showAvailabilityFilter && (
                                    <div>
                                        <div className="form-dropdown">
                                            <h3>Sort by availabilities: </h3>
                                            <select value={sortByAvailabilities} onChange={handleSortByAvailabilities} className="form-select">
                                                <option value="">No Sorting</option>
                                                <option value="part-time">Part Time</option>
                                                <option value="full-time">Full Time</option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </Section>
            
                {selectedCourse && (
                    <Section title={`Applicants for ${selectedCourse}`}> 

                        <div></div>



                        {filterBy && (<h3>Filtered by: {filterBy}</h3>)}
                        {sortBy && (<h3>Sorted by: {sortBy} </h3>)}

                        {filteredApplicants.length > 0 ? (
                            <div className="applicants-list">
                                {filteredApplicants.map(applicant => (
                                    <div 
                                        key={applicant.application_id}
                                        className={`section ${applicant.applicationReviews.selected ? 'selected' : ''}`}
                                    >
                                    
                                        <h3>{applicant.candidate.user.username}</h3>

                                        {selectedCourse === "all" && (<div><strong>Course Name: </strong>{courses.find(c => c.course_code === applicant.course.course_code)?.name}</div>)}

                                        <p><strong>Email:</strong> {applicant.candidate.user.email}</p>
                                        <p><strong>Availability:</strong> {applicant.availability}</p>
                                        <p><strong>Academic Credentials:</strong> {applicant.academic_credentials}</p>

                                        <div className="skills">
                                            <strong>Skills: </strong>
                                            {applicant.skills}
                                        </div>

                                        {/* {findReviewUserId(applicant) !== -1 ? <div>AE {findReviewUserId(applicant)}</div> : <div>EA</div>} */}
                                        

                                        {/* {!selectCandidateFilter ?
                                         <div>
                                            <Link to={`/${applicant.application_id}`} type="tickbox">Select Candidate</Link>
                                        </div> : (<div></div>)} */}

                                        <div className="selection-controls">
                                            <label>
                                                <input 
                                                type="checkbox"
                                                checked={applicant.applicationReviews?.[reviewUserIdIndex]?.selected ?? false}
                                                onChange={() => toggleApplicantSelection(applicant.application_id.toString() ?? '')}
                                                />
                                                <strong> Select Candidate </strong>
                                            </label>
                                        </div>

                                        {/* {applicant.selected?.[currentUser?.id] && (
                                            <>
                                                <div className="form-text">
                                                    <h3 >Your Ranking:</h3>
                                                    <input
                                                        id={`ranking-${applicant.applicantID}`}
                                                        type="number"
                                                        value={applicant.ranking?.[currentUser?.user_id] || ''}
                                                        onChange={(e) => updateRanking(applicant.applicantID ?? '', parseInt(e.target.value) || 0)}
                                                    />
                                                    </div>

                                                    <div className="form-text">
                                                    <h3>Your Comments:</h3>
                                                    <textarea
                                                        id={`comments-${applicant.applicantID}`}
                                                        value={applicant.comments?.[currentUser?.user_id] || ''}
                                                        onChange={(e) => updateComments(applicant.applicantID ?? '', e.target.value)}
                                                        rows={3}
                                                    />
                                                </div>
                                            </>
                                        )} */}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No applicants found for this course or filter criteria.</p>
                        )}
                    </Section>
                    )}
                </div>

            
            <Section title="Visual Representation">
                
                <p className="main-p1">This section displays the popularity of all applicants</p>
                <div className="form-dropdown">
                    <h3>Sort Applicants By</h3>
                    <select value={applicantFilter} onChange={handleApplicantFilterChange} className="form-select">
                        <option value="most-chosen">most chosen</option>
                        <option value="least-chosen">least chosen</option>
                        <option value="not-chosen">not chosen</option>
                    </select>
                </div>

                {applicantFilter === 'most-chosen' && (
                    <div>
                        <h3> Applicants Sorted by Most Chosen: </h3>
                            {mostChosenApplicants.map(applicant => (
                                <div className="section" key={applicant.application_id}>
                                    <strong>#{applicant.timesChosen}</strong>
                                    <p>{applicant.candidate.user.username}</p>
                                    <p>Availability: {applicant.availability}</p>
                                    <p>Academic Credentials: {applicant.academic_credentials}</p>
                                    <p>Email: {applicant.candidate.user.email}</p>
                                
                                    {/* {Object.entries(applicant.comments).map(([lecturerId, comment]) => (
                                        <div key={lecturerId}>
                                            <p>Comments from lecturers: </p>
                                            <p>{getLecturerName(lecturerId)}: {comment}</p>
                                        </div>
                                    ))} */}
                                </div>
                            ))}
                    </div>
                )}
                
                {applicantFilter === 'least-chosen' && (
                    <div>
                        <h3> Applicants Sorted by Least Chosen: </h3>
                            {leastChosenApplicants.map(applicant => (
                                <div className="section" key={applicant.application_id}>
                                    <p>#{applicant.timesChosen}</p>
                                    <p>{applicant.candidate.user.username}</p>
                                    <p>Email: {applicant.candidate.user.email}</p>
                                
                                    {/* {Object.entries(applicant.comments).map(([lecturerId, comment]) => (
                                        <div key={lecturerId}>
                                            <p>Comments from lecturers: </p>
                                            <p>{getLecturerName(lecturerId)}: {comment}</p>
                                        </div>
                                    ))} */}
                                </div>
                            ))}
                    </div>
                )}

                {applicantFilter === 'not-chosen' && (
                    <div>
                        <h3> Applicants Who Have Not Been Selected: </h3>
                            {notSelectedApplicants.length > 0 ? (
                                notSelectedApplicants.map(applicant => (
                                    <div className="section" key={applicant.application_id}>
                                        {/* <p>#{applicant.timesChosen}</p> */}
                                        <p>{applicant.candidate.user.username}</p>
                                        <p>Email: {applicant.candidate.user.email}</p>
                                    
                                        {/* {Object.entries(applicant.comments).map(([lecturerId, comment]) => (
                                            <div key={lecturerId}>
                                                <p>Comments from lecturers: </p>
                                                <p>{getLecturerName(lecturerId)}: {comment}</p>
                                            </div>
                                        ))} */}
                                    </div>
                                ))
                            ) : (
                                <div>All applicants have been selected</div>
                            )}
                    </div>
                )}
            </Section>
        </div>
        )
    );
}

