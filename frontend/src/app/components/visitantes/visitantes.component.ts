import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Visitante } from '../../models/visitante.model';

@Component({
  selector: 'app-visitantes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './visitantes.component.html'
})
export class VisitantesComponent implements OnInit {
  visitantes: Visitante[] = [];
  visitanteActual: Visitante = { nombre: '', documento: '', email: '', telefono: '' };
  editando = false;
  mensaje = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarVisitantes();
  }

  cargarVisitantes(): void {
    this.apiService.getVisitantes().subscribe({
      next: (data) => this.visitantes = data,
      error: (err) => console.error('Error al cargar visitantes:', err)
    });
  }

  guardar(): void {
    if (this.editando && this.visitanteActual.visitante_id) {
      this.apiService.actualizarVisitante(this.visitanteActual.visitante_id, this.visitanteActual).subscribe({
        next: () => {
          this.mensaje = 'Visitante actualizado correctamente';
          this.cargarVisitantes();
          this.cancelar();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.crearVisitante(this.visitanteActual).subscribe({
        next: () => {
          this.mensaje = 'Visitante registrado correctamente';
          this.cargarVisitantes();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editar(visitante: Visitante): void {
    this.visitanteActual = { ...visitante };
    this.editando = true;
    this.mensaje = '';
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar este visitante?')) {
      this.apiService.eliminarVisitante(id).subscribe({
        next: () => {
          this.mensaje = 'Visitante eliminado correctamente';
          this.cargarVisitantes();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.visitanteActual = { nombre: '', documento: '', email: '', telefono: '' };
    this.editando = false;
  }
}
