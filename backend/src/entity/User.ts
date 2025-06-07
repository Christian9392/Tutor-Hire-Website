import { Entity, PrimaryGeneratedColumn, Column, OneToOne, CreateDateColumn} from "typeorm";
import { Admin } from "./Admin";
import { Candidate } from "./Candidate";
import { Lecturer } from "./Lecturer";

@Entity()
export class User {
  @PrimaryGeneratedColumn({type: "int"})
  user_id: number;

  @Column({type: "varchar", length: 20, unique: true})
  username: string;

  @Column({ type: "varchar", length: 150 })
  password_hashed: string;
  
  @Column({ type: "varchar", length: 40 })
  email: string;

  @CreateDateColumn({ type: "datetime" })
  join_date: Date;

  @Column({type: "boolean", default: false})
  is_blocked: boolean;

  @OneToOne(() => Admin, (admin: Admin) => admin.user, {nullable: true})
  admin: Admin;

  @OneToOne(() => Candidate, (candidate: Candidate) => candidate.user, {nullable: true})
  candidate: Candidate;

  @OneToOne(() => Lecturer, (lecturer: Lecturer) => lecturer.user, {nullable: true})
  lecturer: Lecturer;
}
