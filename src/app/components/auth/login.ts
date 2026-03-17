import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginEmail: string = '';
  loginLozinka: string = '';

  constructor(private router: Router) {}

  

  prijaviSe() {
    const baza = JSON.parse(localStorage.getItem('bazaKorisnika') || '[]');
    const pronadjenKorisnik = baza.find((k: any) => 
      k.email === this.loginEmail && (k.lozinka === this.loginLozinka || k.password === this.loginLozinka)
    );

    if (pronadjenKorisnik) {
      localStorage.setItem('ulogovaniKorisnik', JSON.stringify(pronadjenKorisnik));
      alert('Uspešna prijava!');
      this.router.navigate(['/store']);
    }
    else {
      alert('Pogrešan email ili lozinka!');
    }
  }
}