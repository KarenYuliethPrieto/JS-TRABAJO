import { IPetRepository } from '../repositories/IPetRepository'; 

export class DeletePet {
    constructor(private petRepository: IPetRepository) {}

    async execute(id: number): Promise<boolean> {
        return this.petRepository.delete(id);
    }
}