import { Pet } from '../entities/Pet';

export interface PaginationResult<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
}

export interface IPetRepository {
    save(pet: Pet): Promise<Pet>; 
    findAll(page: number, limit: number): Promise<PaginationResult<Pet>>; 
    findById(id: number): Promise<Pet | null>; 
    update(id: number, petData: Partial<Pet>): Promise<Pet | null>; 
    delete(id: number): Promise<boolean>; 
}