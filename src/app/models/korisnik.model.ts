export interface Korisnik {
  ime?: string;        
  prezime?: string;    
  imePrezime?: string; 
  email: string; 
  telefon: string;
  adresa: string; //obavezno - bez adrese nema dostave
  omiljeneVrste: string;
  username?: string;
  password?: string;
  lozinka?: string;   
}