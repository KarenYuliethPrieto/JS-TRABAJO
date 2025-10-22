
import express from 'express';
import { PetRepositoryImpl } from './domain/repositories/PetRepositoryImpl'; 
import { CreatePet } from './domain/use-cases/CreatePet';
import { ListPets } from './domain/use-cases/ListPets'; 
import { PetController } from './presentacion/controllers/PetController';
import { createPetRouter } from './presentacion/routes/index';

const app = express();
app.use(express.json());

const petRepository = new PetRepositoryImpl(); 

const createPetUseCase = new CreatePet(petRepository); 
const listPetsUseCase = new ListPets(petRepository);


const petController = new PetController(createPetUseCase, listPetsUseCase);


const petRouter = createPetRouter(petController);
app.use('/api/pets', petRouter); // Montamos el router en el prefijo /api/pets


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    console.log('Rutas: POST /api/pets, GET /api/pets?page=1&limit=10');
});