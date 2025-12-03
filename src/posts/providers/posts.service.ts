import { Injectable } from '@nestjs/common';
import { UserService } from 'src/users/providers/users.service';

@Injectable()
export class PostsService {
  constructor(private readonly userService: UserService) {}
  public findAll(id: number) {
    const user = this.userService.findById(id);
    return [
      {
        title: 'title1',
        content: 'content1',
      },
      {
        title: 'title2',
        content: 'content2',
      },
    ];
  }
}
