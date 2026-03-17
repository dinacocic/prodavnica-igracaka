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
  @Input() stavke: Igracka[] = []; 
  @Output() onCheckout = new EventEmitter<void>(); 
  @Output() onRemove = new EventEmitter<number>();
 
  //ukupna cena
  get ukupno() {
    return this.stavke.reduce((sum, item) => sum + item.price, 0);
  }

  izmeni(igracka: any) {
    if (igracka.status === 'rezervisano') {
      const noviNaziv = prompt('Izmeni naziv igračke:', igracka.name);
      if (noviNaziv) {
        igracka.name = noviNaziv;
      }
    }
  }

  promeniStatus(item: any, noviStatus: string) {
    item.status = noviStatus;
    if (noviStatus === 'otkazano') {
      console.log(`Igračka ${item.name} je otkazana, ali je još uvek u korpi.`);
    }
  }

  ukloniStavku(index: number) {
    this.onRemove.emit(index);
  }

  potvrdiKupovinu() {
    this.onCheckout.emit();
  }
}