import gql from "graphql-tag";

export const typeDefs = gql `

    type User {
        user_id: ID!
        username: String!
        password_hashed: String
        email: String
        join_date: String
        admin: Admin
        candidate: Candidate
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


    type Query {
        admin(id: ID!): Admin
        authenticateAdmin(username: String!, password: String!): Admin

        users: [User!]!
        candidates: [Candidate]
    }


`;
