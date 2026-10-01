import { Injectable } from '@nestjs/common';
import { Car } from './car.entity';
import { CarsRepository } from './cars.repository';
import { UsersService } from '../users/users.service';
import { CarsMapper } from './dto/cars.mapper';
import { CarSaveDto } from './dto/car.save-dto';
import { CarDto } from './dto/car.dto';

@Injectable()
export class CarsService {
  constructor(
    private readonly repository: CarsRepository,
    private readonly userService: UsersService,
    private readonly carsService: CarsMapper,
  ) {}

  async create(saveDto: CarSaveDto): Promise<CarDto> {
    const entity: Car = this.carsService.mapDtoToEntity(saveDto);
    entity.owner = await this.userService.getActiveEntityById(saveDto.ownerId);
    entity.active = true;
    await this.repository.save(entity);
    return this.carsService.mapEntityToDto(entity);
  }

  async getAllActiveCars(): Promise<Car[]> {
    return await this.repository.findAllActive();
  }

  async getActiveCarById(id: number): Promise<Car> {
    const car: Car | null = await this.repository.findById(id);

    if (!car || !car.active) {
      throw Error();
    }

    return car;
  }

  async update(id: number, car: Car): Promise<void> {
    const foundCar: Car = await this.getActiveCarById(id);
    foundCar.color = car.color;
    await this.repository.save(foundCar);
  }

  async deleteById(id: number): Promise<void> {
    const car: Car = await this.getActiveCarById(id);
    car.active = false;
    await this.repository.save(car);
  }

  async restoreById(id: number): Promise<void> {
    const car: Car | null = await this.repository.findById(id);

    if (car && !car.active) {
      car.active = true;
      await this.repository.save(car);
    }
  }

  async setActiveOwnerToActiveCar(
    carId: number,
    ownerId: number,
  ): Promise<void> {
    const car: Car = await this.getActiveCarById(carId);
    car.owner = await this.userService.getActiveEntityById(ownerId);
    await this.repository.save(car);
  }
}
