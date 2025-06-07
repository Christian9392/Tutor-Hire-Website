import { gql } from "@apollo/client";
import { client } from "./apollo-client";
import {Admin, Application, Candidate, Course, Lecturer, User} from "../types/types";


// // GraphQL Queries
// const GET_ADMIN = gql`
//   query GetAdmin($id: ID!) {
//     admin(id: $id) {
//       user {
//         username
//         email
//         join_date
//       }
//     }
//   }
// `;


// const GET_ADMIN_FROM_USERNAME_PASSWORD = gql`
//   query authenticateUser($username: String!, $password: String!) {
//     authenticateUser(username: $username, password: $password) {
//       username
//       email
//       join_date
//       admin {
//         admin_id
//       }
//     }
//   }
// `;

const GET_ADMIN_FROM_USERNAME_PASSWORD = gql`
  query authenticateAdmin($username: String!, $password: String!) {
    authenticateAdmin(username: $username, password: $password) {
      admin_id
      user {
        username
        email
        join_date
      }
    }
  }
`;

const GET_CANDIDATES = gql`
  query GetCandidates {
    candidates {
      candidate_id
      user {
        username
        password_hashed
      }
    }
  }
`;

const GET_COURSES_BY_SEM = gql`
  query GetCoursesBySem($semester: Int) {
    coursesBySem(semester: $semester) {
      course_id
      course_code
      name
      semester
    }
  }
`;

const CREATE_COURSE = gql`
  mutation CreateCourse(
    $course_code: String!
    $name: String!
    $semester: Int!
  ) {
    createCourse(
      course_code: $course_code
      name: $name
      semester: $semester
    ) {
      course_code
      name
      semester
    }
  }
`;

const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`;

const UPDATE_COURSE = gql`
  mutation UpdateCourse(
    $id: ID!
    $course_code: String
    $name: String
    $semester: Int
  ) {
    updateCourse(
      id: $id
      course_code: $course_code
      name: $name
      semester: $semester
    ) {
      course_code
      name
      semester
    }
  }
`;

const GET_COURSE = gql`
  query GetCourse($id: ID!) {
    course(id: $id) {
      course_id
      course_code
      name
      semester
    }
  }
`;

const GET_USERS = gql`
  query GetUsers {
    users {
      user_id
      username
      is_blocked
    }
  }
`;

const UPDATE_USER_BLOCK_STATUS = gql`
  mutation UpdateUserBlockStatus(
    $id: ID!
    $is_blocked: Boolean
  ) {
    updateUserBlockStatus(
      id: $id
      is_blocked: $is_blocked
    ) {
      user_id
      username
      is_blocked
    }
  }
`;

const GET_COURSES = gql`
  query GetCourses {
    courses {
      course_id
      name
      semester
    }
  }
`;

const GET_LECTURERS = gql`
  query GetLecturers {
    lecturers {
      lecturer_id
      user {
        username
        password_hashed
      }
      courses {
        course_id
        course_code
        name
      }
    }
  }
`;

const GET_APPLICATIONS = gql`
  query GetApplications {
    applications {
      application_id
      candidate {
        candidate_id
        user {
          username
        }
      }
      course {
        course_id
      }
      applicationReviews {
        selected
      }
    }
  }
`;

const ADD_LECTURER_TO_COURSE = gql`
  mutation AddLecturerToCourse($courseId: ID!, $lecturerId: ID!) {
    addLecturerToCourse(courseId: $courseId, lecturerId: $lecturerId) {
      course_id
      course_code
      name
      semester
      lecturers {
        lecturer_id
        user {
          username
        }
      }
    }
  }
`;

const DELETE_LECTURER_FROM_COURSE = gql`
  mutation DeleteLecturerFromCourse($courseId: ID!, $lecturerId: ID!) {
    deleteLecturerFromCourse(courseId: $courseId, lecturerId: $lecturerId) {
      course_id
      course_code
      name
      semester
      lecturers {
        lecturer_id
        user {
          username
        }
      }
    }
  }
`;

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    const { data } = await client.query({ query: GET_USERS });
    return data.users;
  },

  updateUserBlockStatus: async (
    id: string,
    is_blocked: boolean
  ): Promise<User> => {
    const { data } = await client.mutate({
      mutation: UPDATE_USER_BLOCK_STATUS,
      variables: { id, is_blocked },
    });
    return data.updateUserBlockStatus;
  },
}

export const adminService = {
//     getAdmin: async (id: string): Promise<Admin> => {
//     const { data } = await client.query({
//         query: GET_ADMIN,
//         variables: { id },
//     });
//     return data.admin;
//   },

authenticateAdmin: async (username: string, password: string): Promise<Admin | null> => {
    const {data} = await client.query ({
      query: GET_ADMIN_FROM_USERNAME_PASSWORD,
      variables: {username, password},
    });
    return data.authenticateAdmin;
  }
};

export const candidateService = {
  getCandidates: async (): Promise<Candidate[]> => {
    const { data } = await client.query({ query: GET_CANDIDATES });
    return data.candidates;
  },
};

export const lecturerService = {
  getAllLecturers: async (): Promise<Lecturer[]> => {
    const { data } = await client.query({ query: GET_LECTURERS });
    return data.lecturers;
  },
}

export const applicationService = {
  getAllApplications: async (): Promise<Application[]> => {
    const { data } = await client.query({ query: GET_APPLICATIONS });
    return data.applications;
  },
}
export const courseService = {

  getAllCourses: async (): Promise<Course[]> => {
    const { data } = await client.query({ query: GET_COURSES });
    return data.courses;
  },

  getCoursesBySem: async (semester: number): Promise<Course[]> => {
    const { data } = await client.query({query: GET_COURSES_BY_SEM, variables: {semester} })
    console.log(data)
    return data.coursesBySem
  },

  createCourse: async (course: {
    course_code: string;
    name: string;
    semester: number;

  }): Promise<Course> => {
    const { data } = await client.mutate({
      mutation: CREATE_COURSE,
      variables: course,
    });
    return data.createCourse;
  },

  deleteCourse: async (id: string): Promise<boolean> => {
    const { data } = await client.mutate({
      mutation: DELETE_COURSE,
      variables: { id },
    });
    return data.deleteCourse;
  },

  updateCourse: async (
    id: string,
    course: {
      course_code: string;
      name: string;
      semester: number;
    }
  ): Promise<Course> => {
    const { data } = await client.mutate({
      mutation: UPDATE_COURSE,
      variables: { id, ...course },
    });
    return data.updateCourse;
  },

  getCourse: async (id: string): Promise<Course> => {
    const { data } = await client.query({
        query: GET_COURSE,
        variables: { id },
    });
    return data.course;
  },

  addLecturerToCourse: async (courseId: string, lecturerId: string): Promise<Course> => {
    const { data } = await client.mutate({
      mutation: ADD_LECTURER_TO_COURSE,
      variables: { courseId, lecturerId },
    });
    return data.addLecturerToCourse;
  },

  deleteLecturerFromCourse: async (courseId: string, lecturerId: string): Promise<Course> => {
    const { data } = await client.mutate({
      mutation: DELETE_LECTURER_FROM_COURSE,
      variables: { courseId, lecturerId },
    });
    return data.deleteLecturerFromCourse;
  },

};
