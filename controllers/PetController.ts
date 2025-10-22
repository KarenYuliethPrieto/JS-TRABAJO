import { Request, Response } from 'express';
import { CreatePet } from '../../domain/use-cases/CreatePet'; 
import { ListPets } from '../../domain/use-cases/ListPets'; 



export class PetController {
    
    constructor(
        private createPetUseCase: CreatePet,
        private listPetsUseCase: ListPets
    ) {}

    
    async create(req: Request, res: Response): Promise<Response> {
        try {
            const petData = req.body; 
            
         
            const newPet = await this.createPetUseCase.execute(petData);

        
            return res.status(201).json(newPet);
        } catch (error) {
           
            return res.status(400).json({ 
                message: 'Error al crear mascota.', 
                details: error.message 
            });
        }
    }


    async list(req: Request, res: Response): Promise<Response> {
        try {
            // Recoger y convertir los parámetros de paginación de la URL
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;

            // Llamada al Caso de Uso de Paginación
            const result = await this.listPetsUseCase.execute({ page, limit });

            // Respuesta HTTP 200 (OK)
            return res.status(200).json(result);
        } catch (error) {
            return res.status(500).json({ message: 'Error interno del servidor' });
        }
    }
}