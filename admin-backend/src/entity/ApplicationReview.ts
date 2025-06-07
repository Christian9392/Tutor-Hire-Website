import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, ManyToOne, JoinColumn} from "typeorm";
import { Lecturer } from "./Lecturer";
import { Application } from "./Application";


@Entity()
export class ApplicationReview {
  @PrimaryGeneratedColumn({type: "int"})
  application_review_id: number;

  @Column({ type: "boolean" })
  selected: boolean;

  @Column({ type: "varchar", length: 20 })
  ranking: string;
    
  @Column({ type: "varchar", length: 100 })
  comment: string;


  @ManyToOne(() => Lecturer, (lecturer: Lecturer) => lecturer.applicationReviews)
  @JoinColumn({name: "lecturer_id"})
  lecturer: Lecturer;

  @ManyToOne(() => Application, (application: Application) => application.applicationReviews)
  @JoinColumn({name: "application_id"})
  application: Application;

}
