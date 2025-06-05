import gql from "graphql-tag";

export const typeDefs = gql `

    type User {
        user_id: ID!
        email: String!
        password_hashed: String
        name: String
        join_date: String
        admin: Admin
    }

    type Admin {
        admin_id: ID!
        user: User!
    }

    type Query {
        admin(id: ID!): Admin!
    }


`;
