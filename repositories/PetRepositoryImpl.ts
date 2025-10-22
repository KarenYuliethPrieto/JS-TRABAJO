
import { PrismaClient } from '@prisma/client'; 

import { IPetRepository, PaginationResult } from '../../domain/repositories/IPetRepository'; 

import { Pet } from '../../domain/entities/Pet';

const prisma = new PrismaClient();

export class PetRepositoryImpl implements IPetRepository {


    private mapToDomain(prismaData: any): Pet {

        return prismaData as Pet; 
    }


    async save(petData: Pet): Promise<Pet> {
  
        const newPet = await prisma.pet.create({
            data: {
                nombre: petData.nombre,
                fechaNacimiento: petData.fechaNacimiento,
                sexo: petData.sexo,
                peso: petData.peso,
                ownerId: petData.ownerId,
                breedId: petData.breedId,
            },
        });
        return this.mapToDomain(newPet);
    }


    async findAll(page: number, limit: number): Promise<PaginationResult<Pet>> {
     
        const skip = (page - 1) * limit;

     
        const [items, total] = await prisma.$transaction([

            prisma.pet.findMany({ 
                skip: skip, 
                take: limit,
                orderBy: { nombre: 'asc' } 
            }), 

            prisma.pet.count(),
        ]);

        return {
            items: items.map(this.mapToDomain),
            total: total,
            page: page,
            limit: limit,
        };
    }


    async findById(id: number): Promise<Pet | null> {
        const pet = await prisma.pet.findUnique({ 
            where: { id: id } 
        });
        return pet ? this.mapToDomain(pet) : null;
    }

    async update(id: number, petData: Partial<Pet>): Promise<Pet | null> {
        try {
            const updatedPet = await prisma.pet.update({
                where: { id: id },
 
                data: petData, 
            });
            return this.mapToDomain(updatedPet);
        } catch (error) {

            return null; 
        }
    }

    async delete(id: number): Promise<boolean> {
        try {

            await prisma.pet.delete({
                where: { id: id },
            });
            return true; 
        } catch (error) {

            return false;
        }
    }
}