import { Admin } from "../entity/Admin";
import { User } from "../entity/User";
import { Course } from "../entity/Course";
import { Candidate } from "../entity/Candidate";
import { AppDataSource } from "../data-source";
import * as argon2 from "argon2";
import { Lecturer } from "../entity/Lecturer";
import { Application } from "../entity/Application";
import { ApplicationReview } from "../entity/ApplicationReview";

const userRepo = AppDataSource.getRepository(User)
const adminRepo = AppDataSource.getRepository(Admin)
const candidateRepo = AppDataSource.getRepository(Candidate)
const courseRepo = AppDataSource.getRepository(Course)
const lecturerRepo = AppDataSource.getRepository(Lecturer)
const applicationRepo = AppDataSource.getRepository(Application)
const applicationReviewRepo = AppDataSource.getRepository(ApplicationReview)


export const resolvers = {
  Query: {

    // Admins 
    // ---------------------------------------------------------------------------------------------
    // Get admin
    admin: async (_: any, { id }: { id: string }) => {
      return await adminRepo.findOne({ where: { admin_id: parseInt(id) }, relations: ["user"] });
    },

    // Find admin with correct password and login (no lecturers or candidates)
    authenticateAdmin: async (_: any, { username, password }: {username: string, password: string}) => {

      // First check if user exists
      const user = await userRepo.findOne({ where: { username } });
      if (!user) {
        console.log("invalid username")
        return null;
      }

      // Verify password through argon2
      const passwordTrimmed = password.trim();
      try {
        if (await argon2.verify(user.password_hashed, passwordTrimmed)) {
          const admin = await adminRepo.findOne({
            where: { user: { user_id: user.user_id } },
            relations: ["user"],
          });
          return admin;
        }
        else {
          console.log("invalid username")
          return null;
          }
      } catch (error) {
        console.log("Error authenticating user", error);
      }
    },

    // Users
    // ---------------------------------------------------------------------------------------------
    // Get all users
    users: async () => {
      return await userRepo.find();
    },

    // Candidate
    // ---------------------------------------------------------------------------------------------
    // Get candidate
    // candidate: async (_: any, { id }: { id: string }) => {
    //   return await candidateRepo.findOne({ where: { candidate_id: parseInt(id) }, relations: ["user"] });
    // },
    candidates: async () => {
      return await candidateRepo.find({relations: ["user"]});
    },


    lecturers: async () => {
      return await lecturerRepo.find({ relations: ["user", "courses"] }); 
    },

    // Courses
    // ---------------------------------------------------------------------------------------------

    course: async (_: any, { id }: { id: string }) => {
      return await courseRepo.findOne({ where: { course_id: parseInt(id)}});
    },

    courses: async () => {
      return await courseRepo.find();
    },

    // Return courses given a semester
    coursesBySem: async (_: any, { semester }: { semester: number }) => {
      return await courseRepo.find({ where: { semester }});
    },

    applications: async () => {
      return await applicationRepo.find({
        relations: ["applicationReviews", "candidate", "course", "candidate.user"],
      });
    },

  },

  Mutation: {
    createCourse: async (_: any, args: any) => {
      const course = courseRepo.create(args);
      return await courseRepo.save(course);
    },

    deleteCourse: async (_: any, { id }: { id: string }) => {
      const result = await courseRepo.delete(id);
      return result.affected !== 0;
    },

    updateCourse: async ( _: any, { id, ...args }: { id: string } & Partial<Course> ) => {
      await courseRepo.update(id, args);
      return await courseRepo.findOne({
        where: { course_id: parseInt(id) },
      });
    },

    updateUserBlockStatus: async ( _: any, { id, ...args }: { id: string } & Partial<User> ) => {
      await userRepo.update(id, args);
      return await userRepo.findOne({
        where: { user_id: parseInt(id) },
      });
    },

    addLecturerToCourse: async (_: any, { courseId, lecturerId }: { courseId: string, lecturerId: string }) => {

    const course = await courseRepo.findOne({
      where: { course_id: parseInt(courseId) },
      relations: ['lecturers'],  
    });

    const lecturer = await lecturerRepo.findOne({
      where: { lecturer_id: parseInt(lecturerId) },
    });


    if (course && lecturer) {
      course.lecturers.push(lecturer);  
      await courseRepo.save(course);  
      return course;
    }

    return null;
    },

    deleteLecturerFromCourse: async (_: any, { courseId, lecturerId }: { courseId: string, lecturerId: string }) => {
      const course = await courseRepo.findOne({
          where: { course_id: parseInt(courseId) },
          relations: ['lecturers'],  
      });

      if (course) {
          // Remove the lecturer from the course's lecturers array
          course.lecturers = course.lecturers.filter(
              (lecturer) => lecturer.lecturer_id !== parseInt(lecturerId)
          );

          // Save the course after removal
          await courseRepo.save(course);
          return course;
      }

      return null;
    }
  }
};