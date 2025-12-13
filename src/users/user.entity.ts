import { Post } from "src/posts/post.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        type:"varchar",
        length:96,
        name:"first_name",
        nullable:false
    })
    firstName:string;
    @Column({
        type:"varchar",
        length:96,
        name:"last_name",
        nullable:true,
    })
    lastName:string;
    
    @Column({
        type:"varchar",
        length:96,
        nullable:false,
        name:"email",
        unique:true,
    })
    email:string;

    @Column({
        type:"varchar",
        length:96,
        nullable:false,
        name:"password",
    })
    password:string;
    
    @UpdateDateColumn()
    updatedAt:Date;
    @CreateDateColumn()
    createdAt:Date;
    @DeleteDateColumn()
    deletedAt:Date;

    @OneToMany(()=>Post,(post)=>post.author)
    posts:Post[];
}