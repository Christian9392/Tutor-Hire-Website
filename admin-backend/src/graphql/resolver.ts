import { Admin } from "../entity/Admin";
import { User } from "../entity/User";
import { AppDataSource } from "../data-source";
import * as argon2 from "argon2";

const userRepo = AppDataSource.getRepository(User)
const adminRepo = AppDataSource.getRepository(Admin)


export const resolvers = {
  Query: {

    admin: async (_: any, { id }: { id: string }) => {
      return await adminRepo.findOne({ where: { admin_id: parseInt(id) }, relations: ["user"] });
    },

    authenticateUser: async (_: any, { username, password }: {username: string, password: string}) => {

      // First check if user exists
      const user = await userRepo.findOne({ where: { username } });
      if (!user) {
        console.log("invalid username")
        return null;
      }

      const passwordTrimmed = password.trim();
      try {
        if (await argon2.verify(user.password_hashed, passwordTrimmed)) {
          const admin = await adminRepo.findOne({
            where: { user: { user_id: user.user_id } },
            relations: ["user"],
          });
          return admin?.user;
        }
        else {
          console.log("invalid username")
          return null;
          }
      } catch (error) {
        console.log("Error authenticating user", error);
      }
    }
  },
};