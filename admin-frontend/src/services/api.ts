import { gql } from "@apollo/client";
import { client } from "./apollo-client";
import {Admin} from "../types/types";


// GraphQL Queries
const GET_ADMIN = gql`
  query GetAdmin($id: ID!) {
    admin(id: $id) {
      user {
        email
        name
        join_date
      }
    }
  }
`;

export const adminService = {

    getAdmin: async (id: string): Promise<Admin> => {
    const { data } = await client.query({
        query: GET_ADMIN,
        variables: { id },
    });
    return data.admin;
  },
};
