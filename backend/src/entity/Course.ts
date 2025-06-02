import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany, ManyToMany, JoinTable} from "typeorm";
import { Lecturer } from "./Lecturer";
import { Application } from "./Application";

@Entity()
export class Course {
  @PrimaryGeneratedColumn({type: "int"})
  course_id: number;

  @Column({type: "varchar", length: 10, unique: true})
  course_code: string;
  
  @Column({type: "varchar", length: 40})
  name: string;

  @Column({type: "int"})
  semester: number;

  @OneToMany(() => Application, (application: Application) => application.course)
  applications: Application[]

  @ManyToMany(() => Lecturer, (lecturer: Lecturer) => lecturer.courses)
  @JoinTable()
  lecturers: Lecturer[];
}
