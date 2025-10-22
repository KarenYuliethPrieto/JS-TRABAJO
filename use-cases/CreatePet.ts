

import { Pet } from '../entities/Pet';
import { IPetRepository } from '../repositories/IPetRepository';

export interface CreatePetCommand {
    nombre: string;
    sexo: 'M' | 'F';
    peso: number;
    ownerId: number;
    breedId: number;
    fechaNacimiento?: Date; 
}

export class CreatePet { // <-- ¡IMPORTANTE! Clase CreatePet
    constructor(private petRepository: IPetRepository) {}

    async execute(command: CreatePetCommand): Promise<Pet> {
        if (command.peso <= 0) {
            throw new Error("PET_WEIGHT_INVALID: El peso debe ser un valor positivo.");
        }

        const newPet: Pet = {
            id: 0, 
            nombre: command.nombre,
            fechaNacimiento: command.fechaNacimiento || null,
            sexo: command.sexo,
            peso: command.peso,
            ownerId: command.ownerId,
            breedId: command.breedId,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        return this.petRepository.save(newPet);
    }
}