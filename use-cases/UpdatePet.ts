import { Pet } from '../entities/Pet';
import { IPetRepository } from '../repositories/IPetRepository'; 

export interface UpdatePetCommand {
    nombre?: string;
    peso?: number;
    fechaNacimiento?: Date | null;
    sexo?: 'M' | 'F';
    ownerId?: number;
    breedId?: number;
}

export class UpdatePet {
    constructor(private petRepository: IPetRepository) {}

    async execute(id: number, command: UpdatePetCommand): Promise<Pet | null> {
   
        return this.petRepository.update(id, command);
    }
}