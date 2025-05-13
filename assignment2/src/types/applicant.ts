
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
    selected: boolean;
    ranking: number;
    comments: String;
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
        selected: false,
        ranking: 0,
        comments: "funny",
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
        selected: false,
        ranking: 0,
        comments: "smart",
    }
];