// src/app/models/igracka.model.ts

export interface Igracka {
  toyId?: number;
  name: string;
  description: string;
  price: number;
  targetGroup: string;
  ageGroup?: string;
  productionDate?: string;
  imageUrl?: string;
  status?: string;
  rating?: number;
  // Izmeni ovaj deo:
  type: {
    typeId: number; // Dodajemo ovo polje
    name: string;
  };
  recenzije?: {
    korisnik: string;
    komentar: string;
    ocena: number;
  }[];
}