import { Pet } from '../entities/Pet';
import { IPetRepository } from '../repositories/IPetRepository'; 

export class FindPetById {

    constructor(private petRepository: IPetRepository) {}

    async execute(id: number): Promise<Pet | null> {
        return this.petRepository.findById(id);
    }
}