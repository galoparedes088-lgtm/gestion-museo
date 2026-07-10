import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Exposicion } from '../../models/exposicion.model';

@Component({
  selector: 'app-exposiciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exposiciones.component.html'
})
export class ExposicionesComponent implements OnInit {
  exposiciones: Exposicion[] = [];
  exposicionActual: Exposicion = { nombre: '', fecha_inicio: '', fecha_fin: '', sala: '' };
  editando = false;
  mensaje = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarExposiciones();
  }

  cargarExposiciones(): void {
    this.apiService.getExposiciones().subscribe({
      next: (data) => this.exposiciones = data,
      error: (err) => console.error('Error al cargar exposiciones:', err)
    });
  }

  guardar(): void {
    if (this.editando && this.exposicionActual.exposicion_id) {
      this.apiService.actualizarExposicion(this.exposicionActual.exposicion_id, this.exposicionActual).subscribe({
        next: () => {
          this.mensaje = 'Exposición actualizada correctamente';
          this.cargarExposiciones();
          this.cancelar();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.crearExposicion(this.exposicionActual).subscribe({
        next: () => {
          this.mensaje = 'Exposición creada correctamente';
          this.cargarExposiciones();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editar(exposicion: Exposicion): void {
    this.exposicionActual = { ...exposicion };
    this.editando = true;
    this.mensaje = '';
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta exposición?')) {
      this.apiService.eliminarExposicion(id).subscribe({
        next: () => {
          this.mensaje = 'Exposición eliminada correctamente';
          this.cargarExposiciones();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.exposicionActual = { nombre: '', fecha_inicio: '', fecha_fin: '', sala: '' };
    this.editando = false;
  }
}
