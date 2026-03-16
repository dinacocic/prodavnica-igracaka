import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Obavezno za [(ngModel)]
import { Korisnik } from '../../models/korisnik.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  korisnik: any = {
    ime: '',
    prezime: '',
    email: '',
    telefon: '',
    adresa: '',
    omiljeniTip: '', // Podatak o omiljenoj vrsti igračaka
    password: ''
  };

  tipoviIgracaka: string[] = [
    'Slagalice', 
    'Figure', 
    'Edukativne', 
    'Plišane', 
    'Igre uloga', 
    'Tehnologija', 
    'Muzičke', 
    'Sport', 
    'Lepota'
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    const podaci = localStorage.getItem('ulogovaniKorisnik');
    if (podaci) {
      this.korisnik = JSON.parse(podaci);
    }
  }

  sacuvajIzmene() {
  // 1. Ažuriraj trenutno ulogovanog (za sesiju)
  localStorage.setItem('ulogovaniKorisnik', JSON.stringify(this.korisnik));

  // 2. Ažuriraj ga i u glavnoj bazi (da bi login radio sledeći put)
  let baza = JSON.parse(localStorage.getItem('bazaKorisnika') || '[]');
  
  // Nalazimo index korisnika u bazi po emailu (jer je on jedinstven)
  const index = baza.findIndex((k: any) => k.email === this.korisnik.email);

  if (index !== -1) {
    baza[index] = this.korisnik; // Zamenjujemo starog korisnika novim podacima
    localStorage.setItem('bazaKorisnika', JSON.stringify(baza));
  }

  alert('Podaci su uspešno sačuvani u bazi!');
  this.router.navigate(['/store']);
}

  nazad() {
    this.router.navigate(['/store']);
  }
}