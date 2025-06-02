import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, ManyToOne, JoinColumn} from "typeorm";
import { Candidate } from "./Candidate";
import { ApplicationReview } from "./ApplicationReview";
import { RoleType } from "../enums/RoleType";
import { Course } from "./Course";
 
@Entity()
export class Application {
  @PrimaryGeneratedColumn({type: "int"})
  application_id: number;

  @Column({type: "enum", enum: RoleType, unique: true})
  role_type: RoleType;

  @Column({ type: "varchar", length: 20 })
  previous_roles: string;

  @Column({ type: "varchar", length: 20 })
  availability: string;
    
  @Column({ type: "varchar", length: 20 })
  skills: string;

  @Column({ type: "varchar", length: 20 })
  academic_credentials: string;

  @Column({ type: "varchar", length: 20 })
  session_type: string;

  @ManyToOne(() => Candidate, (candidate: Candidate) => candidate.applications)
  @JoinColumn()
  candidate: Candidate;

  @ManyToOne(() => Course, (course: Course) => course.applications)
  @JoinColumn()
  course: Course;

  @OneToMany(() => ApplicationReview, (applicationReview: ApplicationReview) => applicationReview.application)
  applicationReviews: ApplicationReview[];

}
