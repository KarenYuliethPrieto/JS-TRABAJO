export interface Pet {
    id: number;
    nombre: string;
    fechaNacimiento: Date | null; 
    sexo: 'M' | 'F';
    peso: number;
    ownerId: number;
    breedId: number;
    createdAt: Date;
    updatedAt: Date;
}