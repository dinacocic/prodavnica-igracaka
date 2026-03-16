import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
import { ToyService } from '../../services/toy.service';
import { Igracka } from '../../models/igracka.model';
import { Korisnik } from '../../models/korisnik.model'; 
import { CartComponent } from '../cart/cart'; 

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, FormsModule, CartComponent], 
  templateUrl: './store.html',
  styleUrl: './store.css'
})
export class StoreComponent implements OnInit {
  sveIgracke: any[] = [];
  filtriraneIgracke: any[] = [];
  sviTipovi: { id: string, name: string }[] = [];
  
  // Lista za dropdown u HTML-u
  tipoviIgracaka: string[] = ['Slagalice', 'Figure', 'Edukativne', 'Plišane', 'Igre uloga', 'Tehnologija', 'Muzičke', 'Sport', 'Lepota'];

  trenutniKorisnik: Korisnik | null = null;
  korpa: Igracka[] = [];

  tekstPretrage: string = '';
  odabraniTip: string = '';
  odabranaGrupa: string = '';
  maxCena: number = 10000; // Postavljeno na default max vrednost

  @Output() onAddToCard = new EventEmitter<Igracka>();

  constructor(private toyService: ToyService, private router: Router) {}

  ngOnInit() {
    this.ucitajKorisnika();
    
    this.toyService.getIgracke().subscribe({
      next: (podaci: any) => {
        let saServera = Array.isArray(podaci) ? podaci : (podaci.items || []);
        
        const lokalneIgracke: any[] = [
          // DEČACI
  { toyId: 101, name: 'Lego Policijska Stanica', price: 5500, targetGroup: 'dečaci', ageGroup: '5-7', description: 'Veliki set sa stanicom i vozilima.', imageUrl: '/img/1.png', type: { typeId: 1, name: 'Slagalice' } },
  { toyId: 105, name: 'Akciona figura Heroj', price: 1800, targetGroup: 'dečaci', ageGroup: '6+', description: 'Figura sa pokretnim delovima.', imageUrl: '/img/2.png', type: { typeId: 2, name: 'Figure' } },
  { toyId: 106, name: 'Automobil na daljinski', price: 3200, targetGroup: 'dečaci', ageGroup: '8+', description: 'Brzi sportski auto na daljinsko upravljanje.', imageUrl: '/img/1.png', type: { typeId: 5, name: 'Tehnologija' } },
  { toyId: 107, name: 'Set alata za decu', price: 2100, targetGroup: 'dečaci', ageGroup: '3+', description: 'Plastični alat za male majstore.', imageUrl: '/img/3.png', type: { typeId: 6, name: 'Igre uloga' } },

  // DEVOJČICE
  { toyId: 111, name: 'Kuhinja za decu', price: 8500, targetGroup: 'devojčice', ageGroup: '3-6', description: 'Kompletna drvena kuhinja sa dodacima.', imageUrl: '/img/3.png', type: { typeId: 6, name: 'Igre uloga' } },
  { toyId: 112, name: 'Set za crtanje', price: 1200, targetGroup: 'devojčice', ageGroup: '3+', description: 'Kreativni set za crtanje i bojenje.', imageUrl: '/img/4.png', type: { typeId: 3, name: 'Edukativne' } },
  { toyId: 113, name: 'Lutka Princeza', price: 2500, targetGroup: 'devojčice', ageGroup: '3+', description: 'Lutka sa prelepom haljinom i krunom.', imageUrl: '/img/2.png', type: { typeId: 2, name: 'Figure' } },
  { toyId: 114, name: 'Set za pravljenje nakita', price: 1800, targetGroup: 'devojčice', ageGroup: '5+', description: 'Perle i konci za unikatne narukvice.', imageUrl: '/img/4.png', type: { typeId: 3, name: 'Edukativne' } },
  { toyId: 115, name: 'Dvorac za lutke', price: 7200, targetGroup: 'devojčice', ageGroup: '4+', description: 'Veliki dvorac na tri sprata.', imageUrl: '/img/1.png', type: { typeId: 6, name: 'Igre uloga' } },

  // SVI (UNISEX)
  { toyId: 102, name: 'Plišani Zeka', price: 1500, targetGroup: 'svi', ageGroup: '0+', description: 'Mekana igračka za spavanje.', imageUrl: '/img/2.png', type: { typeId: 4, name: 'Plišane' } },
  { toyId: 116, name: 'Muzička vrteška', price: 3500, targetGroup: 'svi', ageGroup: '0-1', description: 'Vrteška za krevetac sa nežnim melodijama.', imageUrl: '/img/2.png', type: { typeId: 7, name: 'Muzičke' } },
  { toyId: 117, name: 'Drvene kocke', price: 2800, targetGroup: 'svi', ageGroup: '1-3', description: 'Edukativne kocke od prirodnog drveta.', imageUrl: '/img/3.png', type: { typeId: 3, name: 'Edukativne' } },
  { toyId: 118, name: 'Slagalica Životinje', price: 900, targetGroup: 'svi', ageGroup: '3+', description: 'Slagalica od 50 delova sa motivima životinja.', imageUrl: '/img/4.png', type: { typeId: 1, name: 'Slagalice' } },
  { toyId: 119, name: 'Lopta za fudbal', price: 1200, targetGroup: 'svi', ageGroup: '5+', description: 'Kvalitetna lopta za sport i igru.', imageUrl: '/img/1.png', type: { typeId: 8, name: 'Sport' } },
  { toyId: 120, name: 'Mikroskop set', price: 4500, targetGroup: 'svi', ageGroup: '8+', description: 'Pravi mali mikroskop za mlade naučnike.', imageUrl: '/img/4.png', type: { typeId: 3, name: 'Edukativne' } }
];
        
        

        this.sveIgracke = [...saServera, ...lokalneIgracke];
        this.izvuciTipove();
        this.pretrazi(); // Inicijalno prikazivanje svih igračaka
      }
    });
  }

  ucitajKorisnika() {
    const podaci = localStorage.getItem('ulogovaniKorisnik');
    if (podaci) {
      this.trenutniKorisnik = JSON.parse(podaci);
    } else {
      this.router.navigate(['/login']);
    }
  }

  odjaviSe() {
    localStorage.removeItem('ulogovaniKorisnik');
    this.router.navigate(['/login']);
  }

  dodajUKorpu(igracka: any) {
    const novaStavka = { ...igracka, status: 'rezervisano' };
    this.korpa = [...this.korpa, novaStavka];
    this.onAddToCard.emit(novaStavka);
  }

  obrisiIzKorpe(index: number) {
    const novaKorpa = [...this.korpa];
    novaKorpa.splice(index, 1);
    this.korpa = novaKorpa;
  }

  potvrdiRezervaciju() {
    if (this.korpa.length === 0) return;
    const ukupno = this.korpa.reduce((sum, i) => sum + i.price, 0);
    alert(`Rezervacija uspešna! Ukupno za uplatu: ${ukupno} RSD.`);
    this.korpa = [];
  }

  izvuciTipove() {
    const mapaTipova = new Map();
    this.sveIgracke.forEach((i: any) => {
      if (i.type && i.type.name) {
        mapaTipova.set(i.type.name, i.type.name);
      }
    });
    this.sviTipovi = Array.from(mapaTipova, ([name, value]) => ({ id: name, name: value }))
                          .sort((a, b) => a.name.localeCompare(b.name));
  }

  // POPRAVLJENA PRETRAGA: Sada kombinuje sve filtere
  pretrazi() {
    const termin = this.tekstPretrage.toLowerCase().trim();

    this.filtriraneIgracke = this.sveIgracke.filter((igracka: any) => {
      // 1. Tekstualna provera (ime, opis i grupa)
      const naziv = String(igracka.name || '').toLowerCase();
      const opis = String(igracka.description || '').toLowerCase();
      // Izmeni ovaj deo unutar filtera:
const grupaIgracke = String(igracka.targetGroup || '').toLowerCase();

const poklapaSeTekst = termin === '' || 
                       naziv.includes(termin) || 
                       opis.includes(termin) || 
                       grupaIgracke.includes(termin) ||
                       (termin === 'devojčice' && grupaIgracke === 'svi') || // Ako kuca devojčice, prikaži i "svi"
                       (termin === 'dečaci' && grupaIgracke === 'svi');     // Ako kuca dečaci, prikaži i "svi"

      // 2. Provera Tipa
      const imeTipa = igracka.type && igracka.type.name ? igracka.type.name : '';
      const poklapaSeTip = this.odabraniTip === '' || imeTipa === this.odabraniTip;

      // 3. Provera Grupe (Kategorije)
      const poklapaSeGrupa = this.odabranaGrupa === '' || 
                             grupaIgracke === this.odabranaGrupa.toLowerCase();

      // 4. Provera cene
      const poklapaSeCena = !this.maxCena || igracka.price <= this.maxCena;

      return poklapaSeTekst && poklapaSeTip && poklapaSeGrupa && poklapaSeCena;
    });
  }

  resetujFiltere() {
    this.tekstPretrage = '';
    this.odabraniTip = '';
    this.odabranaGrupa = '';
    this.maxCena = 10000;
    this.pretrazi();
  }

  idiNaProfil() {
    this.router.navigate(['/profile']);
  }
}