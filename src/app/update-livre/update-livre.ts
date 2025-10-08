import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-update-livre',
  standalone: true, 
  imports: [FormsModule, CommonModule],
  templateUrl: './update-livre.html',
  styles: ``
})
export class UpdateLivre  implements OnInit{
  currentLivre  = new Livre(); 
   constructor(private activatedRoute: ActivatedRoute,
              private router :Router, 
              private livreService: LivreService) { } 
  ngOnInit(): void {
    //console.log(this.activatedRoute.snapshot.params['id']);
    this.currentLivre = this.livreService.consulterLivre(this.activatedRoute.snapshot. params['id']);
    console.log(this.currentLivre); 
  }
  updateLivre()
  { 
    //console.log(this.currentProduit);
    this.livreService.updateLivre(this.currentLivre);
    this.router.navigate(['livres']);
  }
  

}
