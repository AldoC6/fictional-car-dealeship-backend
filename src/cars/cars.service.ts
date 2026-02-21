import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid'
import { CreateCarDto, UpdateCarDto } from './dto';


@Injectable()
export class CarsService {

    private cars: Car[] = [
        {
            id: uuid(),
            brand: 'Toyota',
            model: 'Corolla'
        },
        {
            id: uuid(),
            brand: 'Honda',
            model: 'Civic'
        },
        {
            id: uuid(),
            brand: 'Jeep',
            model: 'Cherokee'
        }
    ];


    public findAll() {
        return this.cars;
    }

    public findOneById(id: string) {
        const car = this.cars.find(car => car.id === id);

        if (!car) throw new NotFoundException(`Car with id ${id} not found`);

        return car;
    }

    public create(createCarDto: CreateCarDto) {

        const car: Car = {
            id: uuid(),
            brand: createCarDto.brand,
            model: createCarDto.model
        }

        this.cars.push(car)

        return car;
    }

    public update(id: string, updateCarDto: UpdateCarDto) {

        let carDB = this.findOneById(id);

        if (updateCarDto.id && updateCarDto.id !== id) {
            throw new BadRequestException('Car id is not valid inside body')
        }

        this.cars = this.cars.map(car => {

            if (car.id === id) {
                carDB = { ...carDB, ...updateCarDto, id }
                return carDB;
            }

            return car;
        })



        return carDB; // Auto actualizado

    }


    public delete(id: string) {

        let carDB: Car = this.findOneById(id)

        this.cars = this.cars.filter(car => car.id !== id);

        return {
            method: 'deleted',
            msg: `car with id ${id} deleted succesfully`
        }

    }

}
