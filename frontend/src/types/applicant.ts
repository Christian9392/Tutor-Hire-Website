
export interface Applicant {
    applicantID: string;
    candidateName: string | undefined;
    candidateID: string | undefined;
    candidateEmail: string | undefined;
    courseCode: string;
    roleType: "tutor" | "lab-assistant";
    previousRoles: string;
    availability: "full-time" | "part-time";
    skills: string;
    academicCredentials: string;
    selected: Record<string, boolean>; 
    timesChosen?: number; 
    ranking: Record<string, number>;
    comments: Record<string, string>
}

export const ApplicantList: Applicant[] = [

    {   applicantID: "1",
        candidateName: "John Smith",
        candidateID: "4004505",
        candidateEmail: "johnsmith@teachteam.com",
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
    {   applicantID: "2",
        candidateName: "Jane Gold",
        candidateID: "4004506",
        candidateEmail: "janegold@teachteam.com",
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