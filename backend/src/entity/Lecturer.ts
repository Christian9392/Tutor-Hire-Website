import { Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn, ManyToMany, OneToMany} from "typeorm";
import { User } from "./User";
import { Course } from "./Course";
import { ApplicationReview } from "./ApplicationReview";

@Entity()
export class Lecturer {
  @PrimaryGeneratedColumn({type: "int"})
  lecturer_id: number;

  @OneToOne(() => User, (user: User) => user.lecturer)
  @JoinColumn({name: "user_user_id"})
  user: User;

  @OneToMany(() => ApplicationReview, (applicationReview: ApplicationReview) => applicationReview.lecturer)
  applicationReviews: ApplicationReview[];
  
  @ManyToMany(() => Course, (course: Course) => course.lecturers)
  courses: Course[];
}
