import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Obra } from '../../models/obra.model';
import { Exposicion } from '../../models/exposicion.model';

@Component({
  selector: 'app-obras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './obras.component.html'
})
export class ObrasComponent implements OnInit {
  obras: Obra[] = [];
  exposiciones: Exposicion[] = [];
  obraActual: Obra = { titulo: '', artista: '', anio: 2000, exposicion_id: 0 };
  editando = false;
  mensaje = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarObras();
    this.cargarExposiciones();
  }

  cargarObras(): void {
    this.apiService.getObras().subscribe({
      next: (data) => this.obras = data,
      error: (err) => console.error('Error al cargar obras:', err)
    });
  }

  cargarExposiciones(): void {
    this.apiService.getExposiciones().subscribe({
      next: (data) => this.exposiciones = data,
      error: (err) => console.error('Error al cargar exposiciones:', err)
    });
  }

  guardar(): void {
    if (this.editando && this.obraActual.obra_id) {
      this.apiService.actualizarObra(this.obraActual.obra_id, this.obraActual).subscribe({
        next: () => {
          this.mensaje = 'Obra actualizada correctamente';
          this.cargarObras();
          this.cancelar();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.crearObra(this.obraActual).subscribe({
        next: () => {
          this.mensaje = 'Obra registrada correctamente';
          this.cargarObras();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editar(obra: Obra): void {
    this.obraActual = { ...obra };
    this.editando = true;
    this.mensaje = '';
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta obra?')) {
      this.apiService.eliminarObra(id).subscribe({
        next: () => {
          this.mensaje = 'Obra eliminada correctamente';
          this.cargarObras();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.obraActual = { titulo: '', artista: '', anio: 2000, exposicion_id: 0 };
    this.editando = false;
  }
}
