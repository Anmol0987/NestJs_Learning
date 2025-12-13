import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { postType } from './enums/postType';
import { PostStatus } from './enums/PostStatus';
import { MetaDataDto } from '../meta-data/dtos/MetaData.dto';
import { MetaData } from 'src/meta-data/meta-data.entity';
import { User } from 'src/users/user.entity';
import { Tag } from 'src/tags/tag.entity';

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: false,
    type: 'varchar',
    length: 96,
  })
  title: string;

  @Column({
    type: 'enum',
    enum: postType,
    nullable: false,
    default: postType.POST,
  })
  postType: postType;

  @Column({
    type: 'varchar',
    length: 96,
    nullable: false,
    unique: true,
  })
  slug: string;

  @Column({
    type: 'enum',
    enum: PostStatus,
    nullable: false,
    default: PostStatus.DRAFT,
  })
  status: PostStatus;

  @Column({
    nullable: true,
    type: 'text',
  })
  content?: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  schema?: string;

  @Column({
    nullable: true,
    type: 'varchar',
    length: 1024,
  })
  featuredImageUrl?: string;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  publishOn?: Date;

  @OneToOne(() => MetaData, (metaData) => metaData.post, {
    cascade: ['insert', 'update', 'remove'],
    eager: true,
  })
  metaOptions?: MetaData;

  @ManyToOne(() => User, (user) => user.posts, {
    eager:true,
  })
  author: User;

  @ManyToMany(() => Tag,(tag)=>tag.posts,{
    eager:true
  })
  @JoinTable()
  tags?: Tag[];
}
