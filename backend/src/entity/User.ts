import { Entity, PrimaryGeneratedColumn, Column, OneToOne} from "typeorm";
import { Admin } from "./Admin";
import { Candidate } from "./Candidate";
import { Lecturer } from "./Lecturer";

@Entity()
export class User {
  @PrimaryGeneratedColumn({type: "int"})
  user_id: number;

  @Column({type: "varchar", length: 20, unique: true})
  username: string;

  @Column({ type: "varchar", length: 20 })
  password: string;

  @Column({ type: "varchar", length: 20 })
  name: string;

  @Column({ type: "varchar", length: 20 })
  email: string;

  @Column({ type: "date" })
  join_date: Date;

  @OneToOne(() => Admin, (admin: Admin) => admin.user)
  admin: Admin;

  @OneToOne(() => Candidate, (candidate: Candidate) => candidate.user)
  candidate: Candidate;

  @OneToOne(() => Lecturer, (lecturer: Lecturer) => lecturer.user)
  lecturer: Lecturer;
}
