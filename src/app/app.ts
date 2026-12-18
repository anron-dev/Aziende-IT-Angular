import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AziendaCard, Azienda } from './azienda-card/azienda-card';

@Component({
  selector: 'app-root',
  imports: [FormsModule, AziendaCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  ricerca = '';
  aziende: Azienda[] = [
    { nome: 'NTT Data', citta: 'Cosenza/Rende', tecnologie: 'Angular, Java/Spring Boot, .NET/C#', link: 'https://it.nttdata.com' },
    { nome: 'IET', citta: 'Rende', tecnologie: 'AI/ML, Big Data, Cloud/DevOps, microservizi', link: 'https://careers.iet.it' },
    { nome: 'Internet & Idee', citta: 'Cosenza', tecnologie: 'QA/Testing, Security, Big Data, Web/Mobile', link: 'https://www.internet-idee.net/it/professionisti-candidatura.php' },
    { nome: 'Lutech', citta: 'Rende', tecnologie: 'AI/GenAI LLM, Data Databricks/Fabric, SAP', link: 'https://lutech.group/it/careers' },
    { nome: 'Innovaway', citta: 'Cosenza', tecnologie: 'IT Service Management, Angular, help desk', link: 'https://www.innovaway.it' },
  ];
  get filtrate(): Azienda[] {
    const q = this.ricerca.toLowerCase();
    return this.aziende.filter(a =>
      (a.nome + a.citta + a.tecnologie).toLowerCase().includes(q));
  }
}
