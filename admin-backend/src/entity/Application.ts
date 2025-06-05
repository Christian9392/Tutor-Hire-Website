import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, ManyToOne, JoinColumn} from "typeorm";
import { Candidate } from "./Candidate";
import { ApplicationReview } from "./ApplicationReview";
import { Course } from "./Course";

enum CandidateType {
    TUTOR = "Tutor",
    LAB_ASSISTANT = "Lab Assistant",
}


@Entity()
export class Application {
  @PrimaryGeneratedColumn({type: "int"})
  application_id: number;

  @Column({type: "enum", enum: CandidateType, unique: true})
  role_type: CandidateType;

  @Column({ type: "varchar", length: 20 })
  previous_roles: string;

  @Column({ type: "varchar", length: 20 })
  availability: string;
    
  @Column({ type: "varchar", length: 60 })
  skills: string;

  @Column({ type: "varchar", length: 20 })
  academic_credentials: string;

  @ManyToOne(() => Candidate, (candidate: Candidate) => candidate.applications)
  @JoinColumn({name: "candidate_id"})
  candidate: Candidate;

  @ManyToOne(() => Course, (course: Course) => course.applications)
  @JoinColumn({name: "course_id"})
  course: Course;

  @OneToMany(() => ApplicationReview, (applicationReview: ApplicationReview) => applicationReview.application)
  applicationReviews: ApplicationReview[];

}
