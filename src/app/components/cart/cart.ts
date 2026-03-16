import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Igracka } from '../../models/igracka.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  @Input() stavke: Igracka[] = []; // Ovde je naziv 'stavke'
  @Output() onCheckout = new EventEmitter<void>(); // I ovde je 'onCheckout'
  @Output() onRemove = new EventEmitter<number>();
 

  get ukupno() {
    return this.stavke.reduce((sum, item) => sum + item.price, 0);
  }

  // Menjanje podataka - dozvoljeno samo za 'rezervisano'
  izmeni(igracka: any) {
    if (igracka.status === 'rezervisano') {
      const noviNaziv = prompt('Izmeni naziv igračke:', igracka.name);
      if (noviNaziv) {
        igracka.name = noviNaziv;
      }
    }
  }

  // Menjanje statusa
  // U cart.ts fajlu
promeniStatus(item: any, noviStatus: string) {
  item.status = noviStatus;
  
  if (noviStatus === 'otkazano') {
    console.log(`Igračka ${item.name} je otkazana, ali je još uvek u korpi.`);
  }
}

  // Brisanje iz korpe - poziva tvoju funkciju u app.ts
  ukloniStavku(index: number) {
    this.onRemove.emit(index);
  }

  potvrdiKupovinu() {
    this.onCheckout.emit();
  }
}