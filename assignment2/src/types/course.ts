export type Course = {
    code: string;
    name: string;
    applicants: string[];
}

export const CourseList: Course[] = [
    {code: "COSC2924", name: "Full Stack Development", applicants: ['4004505', '4004506', '4004507', '4004508']},
    {code: "COSC2925", name: "Mobile Application Development", applicants: ['4004505', '4004507']},
    {code: "COSC2926", name: "Algorithms and Analysis", applicants: ['4004506', '4004508']},
    {code: "COSC2927", name: "Computer Architecture Design", applicants: ['4004508']},
    {code: "COSC2928", name: "Advanced Machine Learning", applicants: ['4004506', '4004507']}
]; 