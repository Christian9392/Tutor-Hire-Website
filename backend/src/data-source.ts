import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { Admin } from "./entity/Admin";
import { Lecturer } from "./entity/Lecturer";
import { Course } from "./entity/Course";
import { Candidate } from "./entity/Candidate";
import { Application } from "./entity/Application";
import { ApplicationReview } from "./entity/ApplicationReview";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "209.38.26.237",
  port: 3306,
  username: "S4005338",
  password: "qwertyuiop1",
  database: "S4005338",
  // synchronize: true will automatically create database tables based on entity definitions
  // and update them when entity definitions change. This is useful during development
  // but should be disabled in production to prevent accidental data loss.
  synchronize: true,
  logging: true,
  entities: [User, Admin, Lecturer, Course, Candidate, Application, ApplicationReview],
  migrations: [],
  subscribers: [],
});
