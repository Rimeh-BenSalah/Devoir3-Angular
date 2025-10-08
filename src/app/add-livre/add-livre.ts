import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-livre',
  standalone: true, 
  imports: [FormsModule],
  templateUrl: './add-livre.html',
  styleUrl: './add-livre.css'
})
export class AddLivre implements OnInit {
  ngOnInit(): void {
    
  }
  newLivre = new Livre(); 
   message! : string;
  constructor(private livreService: LivreService,private router :Router) { } 
  addLivre(){ 
    //console.log(this.newLivre); 
    this.livreService.ajouterLivre(this.newLivre); 
    this.message = "Livre "+this.newLivre.nomLivre +" ajouté avec succès !"
    this.router.navigate(['livres']);
  } 
}
