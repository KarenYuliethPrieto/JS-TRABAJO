

import { Pet } from '../entities/Pet';
import { IPetRepository, PaginationResult } from '../repositories/IPetRepository'; 

export interface ListPetsCommand {
    page: number; 	
    limit: number; 	
} 

export class ListPets { 
    constructor(private petRepository: IPetRepository) {}
    
    /**
     * @param command - Objeto con los parámetros de paginación.
     * @returns Un objeto con la lista de mascotas y la información de paginación.
     */
    async execute(command: ListPetsCommand): Promise<PaginationResult<Pet>> {
 
        const page = Math.max(1, command.page); 
        const limit = Math.max(1, command.limit); 
        
    
        return this.petRepository.findAll(page, limit);
    }
}