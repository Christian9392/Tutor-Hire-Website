import { Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany} from "typeorm";
import { User } from "./User";
import { Application } from "./Application";

@Entity()
export class Candidate {
  @PrimaryGeneratedColumn({type: "int"})
  candidate_id: number;

  @OneToOne(() => User, (user: User) => user.candidate)
  @JoinColumn({name: "user_user_id"})
  user: User;
  
  @OneToMany(() => Application, (application: Application) => application.candidate)
  applications: Application[];

}
