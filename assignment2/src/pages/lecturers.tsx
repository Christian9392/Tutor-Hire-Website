import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Course, CourseList } from "../types/course";
import { useData } from "../context/DataContext";
import { Applicant } from "@/types/applicant";

const Lecturers: React.FC = () => {

    // State hooks
    const [courses, setCourses] = useState<Course[]>([]);
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [filterBy, setFilterBy] = useState<string>('');
    const [sortBy, setSortBy] = useState<string>('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    const { user } = useAuth();
    const { applicants: allApplicants } = useData();

    useEffect(() => {
        setCourses(CourseList);
        setApplicants(allApplicants);
    }, [])


    // handle course selection
    const handleCourseChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedCourse(event.target.value);
    };

    // handle search input changes
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    // handle filter type changes
    const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setFilterBy(event.target.value);
    };

    // handle sort changes
    const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSortBy(event.target.value);
    };

    // handle sort by (ascending/descending)
    const toggleSortOrder = () => {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    };

    // select/deselect tutor
    const toggleTutorSelection = (id: string) => {
        setApplicants(applicants.map( applicant => 
            applicant.applicantID === id ? {...applicant, selected: !applicant.selected } : applicant
        ));
    };

    //update tutor ranking
    const updateRanking = (id: string, ranking: number) => {
        setApplicants(applicants.map(applicant => 
            applicant.applicantID === id ? {...applicant, ranking } : applicant
        ));
    };
    
    // update tutor comments
    const updateComments = (id: string, comments: string) => {
        setApplicants(applicants.map(applicant => 
            applicant.applicantID === id ? {...applicant, comments} : applicant
        ));
    };

    //get course object based on course code
    const getCurrentCourse = () => {
        return courses.find(course => course.code === selectedCourse);
    };

    // filter applicants based on selected course and search term
    const getFilteredApplicants = () => {
        if (!selectedCourse) {
            return [];
        }

        const currentCourse = getCurrentCourse();
        if (!currentCourse) {
            return [];
        }

        //get applicants for the selected course
        let applicantTutors = applicants.filter(applicant =>
            applicant.courseCode === getCurrentCourse()?.code
        )

        if (searchTerm) {
            applicantTutors = applicantTutors.filter(applicant => {
                if (filterBy === 'name') {
                    return applicant.tutorName?.toLowerCase().includes(searchTerm.toLowerCase());
                } else if (filterBy === 'skills') {
                    return applicant.skills.toLowerCase().includes(searchTerm.toLowerCase());
                } 
                else if (filterBy === 'availability') {
                    return applicant.availability.toLowerCase().includes(searchTerm.toLowerCase());
                } 
                else if (filterBy === 'course' && selectedCourse) {
                    const course = courses.find(c => c.code === selectedCourse);
                    return course?.name.toLowerCase().includes(searchTerm.toLowerCase());
                }
                return true;
            });
        }

        // apply sorting
        if (sortBy) {
            applicantTutors.sort((a, b) => {
                if (sortBy === 'availability') {
                    const comparison = a.availability.localeCompare(b.availability);
                    return sortOrder === 'asc' ? comparison : -comparison;
                }
                else if (sortBy === 'name') {
                    const comparison = (a.tutorName ?? '').localeCompare(b.tutorName ?? '');
                    return sortOrder === 'asc' ? comparison : -comparison;
                }
                return 0;
            });
        }
        return applicantTutors;
    };

    const filteredApplicants = getFilteredApplicants();


    return (
        user?.type !== "lecturer" ? ( <div> Please sign in as a lecturer to view this page </div> ) :
        (
        <div className="lecturers-container">
            <h1>Lecturer Dashboard</h1>
            <div className="course-selection">
                <h2>Select a Course</h2>
                <select value={selectedCourse} onChange={handleCourseChange}>
                    <option value="">Select a Course</option>
                    {courses.map(course => (
                        <option key={course.code} value={course.code}>
                            {course.code} - {course.name}
                        </option>
                    ))}
                </select>
            </div>

        {selectedCourse && (
            <div className="applicants-selection">
                <h2>Applicants for {selectedCourse}</h2>

                <div className="filters">
                    <div className="search-container">
                        <input 
                        type="text"
                        placeholder="Search applicants..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        />

                        <select value={filterBy} onChange={handleFilterChange}>
                            <option value="name">Search by Name</option>
                            <option value="skills">Search by Skills</option>
                            <option value="availability">Search by Availability</option>
                            <option value="course">Search by Course Name</option>
                        </select>
                        
                    </div>

                    <div className="sort-container">
                        <select value={sortBy} onChange={handleSortChange}>
                            <option value="none">No Sorting</option>
                            <option value="name">Sort by Name</option>
                            <option value="availability">Sort by Availability</option>
                        </select>

                        <button onClick={toggleSortOrder}>
                            {sortOrder === 'asc' ? '↑ Ascending': '↓ Descending'}
                        </button>
                    </div>
                </div>

                {filteredApplicants.length > 0 ? (
                    <div className="applicants-list">
                        {filteredApplicants.map(applicant => (
                            <div 
                                key={applicant.applicantID}
                                className={`applicant-card ${applicant.selected ? 'selected' : ''}`}
                            >
                            
                                <h3>{applicant.tutorName}</h3>
                                <p><strong>Email:</strong> {applicant.tutorEmail}</p>
                                <p><strong>Availability:</strong> {applicant.availability}</p>

                                <div className="skills">
                                    <strong>Skills:</strong>
                                    <div>
                                        {applicant.skills}
                                    </div>
                                </div>

                                <div className="selection-controls">
                                    <label>
                                        <input 
                                        type="checkbox"
                                        checked={applicant.selected}
                                        onChange={() => toggleTutorSelection(applicant.tutorID??'')}
                                        />
                                        Select Candidate
                                    </label>
                                </div>

                                {applicant.selected && (
                                    <>
                                        <div className="ranking-control">
                                            <label htmlFor={`ranking-${applicant.tutorID}`}>Ranking:</label>
                                            <input
                                            id={`ranking-${applicant.tutorID}`}
                                            type="number"
                                            min="1"
                                            max="4"
                                            value={applicant.ranking || ''}
                                            onChange={(e) => updateRanking(applicant.tutorID ?? '', parseInt(e.target.value) || 0)}/>
                                        </div>

                                        <div className="comments-control">
                                            <label htmlFor={`comments-${applicant.tutorID}`}>Comments:</label>
                                            <textarea
                                             id={`comments-${applicant.tutorID}`}
                                             value={String(applicant.comments)}
                                             onChange={(e) => updateComments(applicant.tutorID??'', e.target.value)}
                                             rows={3}
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No applicants found for this course or filter criteria.</p>
                )}
                
            </div>
            )
            
            }

        </div>
        )
    );
}

export default Lecturers;
