import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { CarsModule } from './Cars/cars.module.js';

@Module({
  imports: [UsersModule, CarsModule],
})
export class AppModule {}
