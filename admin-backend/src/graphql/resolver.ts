import { Admin } from "../entity/Admin";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

const userRepo = AppDataSource.getRepository(User)
const adminRepo = AppDataSource.getRepository(Admin)



export const resolvers = {
  Query: {
    admin: async (_: any, { id }: { id: string }) => {
      return await adminRepo.findOne({ where: { admin_id: parseInt(id) }, relations: ["user"] });
    },
  },
};
