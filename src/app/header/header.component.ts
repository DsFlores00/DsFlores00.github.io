import { Component } from '@angular/core';
import { HeaderService } from '../services/header-service/header.service';
import { Header } from '../models/header/header.model'; // Importamos el modelo [cite: 1831]
import { map } from 'rxjs/operators'; // Operador necesario para procesar los datos [cite: 1832]

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  // Creamos una instancia del modelo para guardar los datos de Firestore 
  header: Header = new Header();

  constructor (public headerService: HeaderService) {
    console.log(this.headerService);
    
    // 1. Llamamos al método getHeader del servicio [cite: 1853]
    // 2. Usamos pipe y map para darle formato a la respuesta de Firebase [cite: 1853, 1855]
    this.headerService.getHeader().snapshotChanges().pipe(
      map(changes =>
        changes.map(c =>
          ({ id: c.payload.doc.id, ...c.payload.doc.data() }) // Extraemos el ID y los datos [cite: 1859, 1860]
        )
      )
    ).subscribe(data => {
      // 3. Como el Header solo tiene un documento, tomamos la posición [0] [cite: 1806, 1869]
      this.header = data[0]; 
      console.log(this.header);
    });
  }
}
