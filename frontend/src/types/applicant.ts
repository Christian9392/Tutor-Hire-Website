
export interface Applicant {
    applicantID: string;
    tutorName: string | undefined;
    tutorID: string | undefined;
    tutorEmail: string | undefined;
    courseCode: string;
    // courseName: string;
    roleType: "tutor" | "lab-assistant";
    previousRoles: string;
    availability: "full-time" | "part-time";
    skills: string;
    academicCredentials: string;
    selected: { [lecturerId: string]: boolean }; 
    timesChosen: number; 
    ranking: { [lecturerId: string]: number | undefined }
    comments: { [lecturerId: string]: string | undefined };
}

export const ApplicantList: Applicant[] = [

    {applicantID: "1",
        tutorName: "John Smith",
        tutorID: "4004505",
        tutorEmail: "johnsmith@teachteam.com",
        courseCode: "COSC2924",
        // courseName: "Full Stack Development",
        roleType: "tutor",
        previousRoles: "",
        availability: "part-time",
        skills: 'C++, Python, Data Structures',
        academicCredentials: 'bachelors-degree',
        selected: {},
        timesChosen: 2,
        ranking: {},
        comments: {},
    },
    {applicantID: "2",
        tutorName: "Jane Gold",
        tutorID: "4004506",
        tutorEmail: "janegold@teachteam.com",
        courseCode: "COSC2925",
        // courseName: "Mobile Application Development",
        roleType: "lab-assistant",
        previousRoles: "",
        availability: "full-time",
        skills: 'Java, Machine Learning, Algorithms',
        academicCredentials: 'masters-degree',
        selected: {},
        timesChosen: 1,
        ranking: {},
        comments: {},
    }
];