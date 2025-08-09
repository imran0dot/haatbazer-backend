import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';

const url =
  (process.env.environment as string) === 'dev'
    ? 'mongodb://localhost:27017/haatbazer'
    : 'mongodb://localhost:27017/haatbazer';

@Module({
  imports: [MongooseModule.forRoot(url), UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
