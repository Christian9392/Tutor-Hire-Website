import { gql } from "@apollo/client";
import { client } from "./apollo-client";
import {Admin} from "../types/types";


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


const GET_ADMIN_FROM_USERNAME_PASSWORD = gql`
  query authenticateUser($username: String!, $password: String!) {
    authenticateUser(username: $username, password: $password) {
      username
      email
      join_date
      admin {
        admin_id
      }
    }
  }
`;


export const adminService = {
//     getAdmin: async (id: string): Promise<Admin> => {
//     const { data } = await client.query({
//         query: GET_ADMIN,
//         variables: { id },
//     });
//     return data.admin;
//   },

  authenticateUser: async (username: string, password: string): Promise<Admin | null> => {
    const {data} = await client.query ({
      query: GET_ADMIN_FROM_USERNAME_PASSWORD,
      variables: {username, password},
    });
    return data.authenticateUser;
  }

  
  

};
