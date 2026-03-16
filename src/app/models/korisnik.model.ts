export interface Korisnik {
  ime?: string;        // Dodajemo ovo zbog auth.ts
  prezime?: string;    // Dodajemo ovo zbog auth.ts
  imePrezime?: string; // Ovo koristiš u profilu
  email: string;
  telefon: string;
  adresa: string;
  omiljeneVrste: string;
  username?: string;
  password?: string;
  lozinka?: string;    // Dodajemo ovo jer ga auth.ts traži
}