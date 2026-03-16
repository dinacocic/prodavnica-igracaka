// src/app/app.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreComponent } from './components/store/store'; 
import { RouterModule, Router } from '@angular/router';
import { Korisnik } from './models/korisnik.model';
import { Igracka } from './models/igracka.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,  
    RouterModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  isUlogovan = false;
  trenutniKorisnik: Korisnik | null = null;
  korpa: Igracka[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.osveziPodatkeKorisnika();
  }

  // --- LOGIKA KORISNIKA ---

  osveziPodatkeKorisnika() {
    const sacuvan = localStorage.getItem('ulogovaniKorisnik');
    if (sacuvan) {
      try {
        this.trenutniKorisnik = JSON.parse(sacuvan);
        this.isUlogovan = true;
      } catch (e) {
        console.error("Greška pri čitanju korisnika iz memorije", e);
      }
    }
  }

  obradiPrijavu(podaci: Korisnik) {
    this.trenutniKorisnik = podaci;
    this.isUlogovan = true;
    this.router.navigate(['/store']);
  }

  odjaviSe() {
    localStorage.removeItem('ulogovaniKorisnik');
    this.isUlogovan = false;
    this.trenutniKorisnik = null;
    this.korpa = []; 
    this.router.navigate(['/login']); // Bolje da te baci na login nakon odjave
  }

  // --- LOGIKA KORPE ---

  dodajUKorpu(igracka: Igracka) {
    const novaIgracka = { ...igracka, status: 'rezervisano' };
    this.korpa = [...this.korpa, novaIgracka];
  }

  obrisiIzKorpe(index: number) {
    const novaKorpa = [...this.korpa];
    novaKorpa.splice(index, 1);
    this.korpa = novaKorpa;
  }

  potvrdiRezervaciju() {
    if (this.korpa.length === 0) {
      alert('Vaša korpa je prazna!');
      return;
    }

    const total = this.korpa.reduce((sum, item) => sum + item.price, 0);
    alert(`Uspešno ste rezervisali igračke! Ukupan iznos: ${total} RSD.`);
    this.korpa = []; 
    this.router.navigate(['/store']);
  }

  // --- NAVIGACIJA ---

  idiNaProdavnicu() {
    this.router.navigate(['/store']);
  }

  idiNaProfil() {
    this.router.navigate(['/profile']);
  }

  // Ova funkcija povezuje StoreComponent sa glavnom korpom u AppComponent-u
  onRouteActivate(componentRef: any) {
    if (componentRef instanceof StoreComponent) {
      componentRef.onAddToCard.subscribe((igracka: Igracka) => {
        this.dodajUKorpu(igracka);
      });
    }
  }
}