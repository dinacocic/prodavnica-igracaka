import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Korisnik } from '../../models/korisnik.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  noviKorisnik: Korisnik = { ime: '', prezime: '', email: '', telefon: '', adresa: '', omiljeneVrste: '', lozinka: '' };

  constructor(private router: Router) {}

  registrujSe() {
    if (this.noviKorisnik.email && this.noviKorisnik.lozinka) {
      const postojeci = JSON.parse(localStorage.getItem('bazaKorisnika') || '[]');
      postojeci.push(this.noviKorisnik);
      localStorage.setItem('bazaKorisnika', JSON.stringify(postojeci));
      
      alert('Uspešna registracija!');
      this.router.navigate(['/login']); // Šalje ga na login
    }
  }
}