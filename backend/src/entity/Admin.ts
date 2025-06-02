import { Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn} from "typeorm";
import { User } from "./User";

@Entity()
export class Admin {
  @PrimaryGeneratedColumn({type: "int"})
  admin_id: number;

  @OneToOne(() => User, (user: User) => user.admin)
  @JoinColumn({name: "user_user_id"})
  user: User;
}
