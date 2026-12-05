/*import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('primabela-app');
}*/

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

/*export class App {
  produits = [
    { nom: 'Chocolat', prix: 1500, stock: 12 },
    { nom: 'Lait', prix: 1200, stock: 0 },
    { nom: 'Biscuit', prix: 800, stock: 20 },
    { nom: 'Jus', prix: 1000, stock: 8 },
    { nom: 'Café', prix: 2500, stock: 5 },
    { nom: 'Thé', prix: 900, stock: 15 },
  ];
}*/
export class App {
  recherche = '';
  seulementDispo = false;

  produits = [
    { nom: 'Casque de réalité virtuel', prix: 150000, stock: 12 , image: 'realit.png'},
    { nom: 'Base hyper sono', prix: 79000, stock: 0, image :'ba_ren.png' },
    { nom: 'Scaner haute resolution', prix: 33800, stock: 20 , image :'scaner.png' },
    { nom: 'Climatiseur b-54', prix: 100000, stock: 8, image:'clim.png' },
    { nom: 'Souri filaire USB-4.0', prix: 6500, stock: 5 ,image :'souri.png' },
    { nom: 'Laptop pour bureau', prix: 90000, stock: 15 ,image:'ordi_b.png' },
    { nom: 'Imprimante laser', prix: 150000, stock: 12, image:'grand_imp.png' },
    { nom: 'Bafle', prix: 42000, stock: 0 , image :'un_bafl.png'},
    { nom: 'lunet de video conférence', prix: 5000, stock: 20, image:'lunet.png' },
    { nom: 'laptop pour ingénieur', prix: 100000, stock: 8, image:'ordi_n.png' },
    { nom: 'Double base', prix: 250000, stock: 5 , image:'Double_b.png' },
    { nom: 'Imprimente pour Bureau', prix: 90000, stock: 15 , image :'imp_petit.png' },
    { nom: 'casque acoustique', prix: 25000, stock: 5 , image:'casq.png' },
    { nom: 'Montre connecté', prix: 90000, stock: 15 , image :'mont.png'},
    { nom: 'Casque pour vidéo conférance', prix: 90090, stock: 15 , image:'p01.png' },
  ];

  get produitsFiltres() {
    return this.produits.filter(p => {
      const okNom = p.nom.toLowerCase().includes(this.recherche.toLowerCase());
      const okStock = !this.seulementDispo || p.stock > 0;
      return okNom && okStock;
    });
  }
  nouveauNom = '';
  nouveauPrix = 0;
  nouveauStock = 0;
  nouvelleImage = '';

  ajouterProduit() {
    if (!this.nouveauNom) return;
    this.produits.push({ 
      nom: this.nouveauNom, 
      prix: this.nouveauPrix, 
      stock: this.nouveauStock,
      image : ''
    });
    this.nouveauNom = '';
    this.nouveauPrix = 0;
    this.nouveauStock = 0;
  }
    panier: any[] = [];

  ajouterAuPanier(p: any) {
    this.panier.push(p);
  }

  get totalPanier() {
    let total = 0;
    for (let p of this.panier) {
      total = total + p.prix;
    }
    return total;
  }
    supprimerDuPanier(index: number) {
    this.panier.splice(index, 1);
  }

  viderPanier() {
    this.panier = [];
  }
}
