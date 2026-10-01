import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Length, Matches, Min, Validate } from 'class-validator';
import { CarYearValidator } from '../validation/car-year.validator';

export class CarSaveDto {
  @ApiProperty()
  @Length(2, 20)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Brand should contain only Latin capital and small letters, spaces, dashes and apostrophes',
  })
  brand: string;

  @ApiProperty()
  model: string;

  @ApiProperty()
  @Validate(CarYearValidator, {
    message: 'Car year should be between 1900 and the current year',
  })
  year: number;

  @ApiProperty()
  vin: string;

  @ApiProperty()
  color: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  ownerId: number;
}
