export interface Igracka {
  toyId?: number;  //nije obavezno
  name: string;    //jeste obavezno
  description: string;
  price: number;
  targetGroup: string;
  ageGroup?: string;
  productionDate?: string;
  imageUrl?: string;
  status?: string;
  rating?: number;
  type: {
    typeId: number; 
    name: string;
  };
  recenzije?: {
    korisnik: string;
    komentar: string;
    ocena: number;
  }[];
}