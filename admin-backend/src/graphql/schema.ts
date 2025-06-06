import gql from "graphql-tag";

export const typeDefs = gql `

    type User {
        user_id: ID!
        username: String!
        password_hashed: String
        email: String
        join_date: String
        is_blocked: Boolean
        admin: Admin
        candidate: Candidate
        lecturer: Lecturer
    }

    type Admin {
        admin_id: ID
        user: User
    }

    type Candidate {
        candidate_id: ID!
        user: User!
        applications: [Application]
    }

    type Application {
        application_id: ID!
    }
    
    type Lecturer {
        lecturer_id: ID!
        user: User
        applicationReviews: [ApplicationReview]
        courses: [Course]
    }

    type Course {
        course_id: ID!
        course_code: String
        name: String
        semester: Int
        applications: [Application]
        lecturers: [Lecturer]
    }

    type ApplicationReview {
        application_review_id: ID!
        selected: Boolean!
        ranking: String!
        comment: String!
        lecturer: Lecturer!
        application: Application!
    }


    type Query {
        admin(id: ID!): Admin
        authenticateAdmin(username: String!, password: String!): Admin

        users: [User!]!
        candidates: [Candidate]

        lecturers: [Lecturer]

        course(id: ID!): Course
        courses: [Course!]!
        coursesBySem(semester: Int): [Course]
    }

    type Mutation {
        createCourse(
        course_code: String!
        name: String!
        semester: Int!
        ): Course!
        
        deleteCourse(id: ID!): Boolean!

        updateCourse(
        id: ID!
        course_code: String
        name: String
        semester: Int
        ): Course!

        updateUserBlockStatus(
        id: ID!
        is_blocked: Boolean
        ): User!

        addLecturerToCourse(
        courseId: ID!
        lecturerId: ID!
        ): Course!

        deleteLecturerFromCourse(
        courseId: ID!
        lecturerId: ID!
        ): Course!
    }


`;
