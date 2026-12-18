import { Component, Input } from '@angular/core';

export interface Azienda { nome: string; citta: string; tecnologie: string; link: string; }

@Component({
  selector: 'app-azienda-card',
  templateUrl: './azienda-card.html',
  styleUrl: './azienda-card.css'
})
export class AziendaCard {
  @Input({ required: true }) azienda!: Azienda;
}
