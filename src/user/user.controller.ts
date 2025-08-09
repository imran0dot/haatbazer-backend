import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.schema';

@Controller('user')
export class UserController {
  constructor(private readonly userServices: UserService) {}

  @Post()
  async createUser(@Body() body: Partial<User>) {
    return this.userServices.create(body);
  }

  @Get()
  async getAllUser() {
    return this.userServices.findAll();
  }
}
