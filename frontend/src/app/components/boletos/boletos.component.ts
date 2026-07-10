import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Boleto } from '../../models/boleto.model';
import { Visitante } from '../../models/visitante.model';
import { Exposicion } from '../../models/exposicion.model';

@Component({
  selector: 'app-boletos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './boletos.component.html'
})
export class BoletosComponent implements OnInit {
  boletos: Boleto[] = [];
  visitantes: Visitante[] = [];
  exposiciones: Exposicion[] = [];
  boletoActual: Boleto = { visitante_id: 0, exposicion_id: 0, fecha: '', precio: 80 };
  editando = false;
  mensaje = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarBoletos();
    this.cargarVisitantes();
    this.cargarExposiciones();
  }

  cargarBoletos(): void {
    this.apiService.getBoletos().subscribe({
      next: (data) => this.boletos = data,
      error: (err) => console.error('Error al cargar boletos:', err)
    });
  }

  cargarVisitantes(): void {
    this.apiService.getVisitantes().subscribe({
      next: (data) => this.visitantes = data,
      error: (err) => console.error('Error al cargar visitantes:', err)
    });
  }

  cargarExposiciones(): void {
    this.apiService.getExposiciones().subscribe({
      next: (data) => this.exposiciones = data,
      error: (err) => console.error('Error al cargar exposiciones:', err)
    });
  }

  guardar(): void {
    if (this.editando && this.boletoActual.boleto_id) {
      this.apiService.actualizarBoleto(this.boletoActual.boleto_id, this.boletoActual).subscribe({
        next: () => {
          this.mensaje = 'Boleto actualizado correctamente';
          this.cargarBoletos();
          this.cancelar();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.crearBoleto(this.boletoActual).subscribe({
        next: () => {
          this.mensaje = 'Boleto emitido correctamente';
          this.cargarBoletos();
          this.cancelar();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editar(boleto: Boleto): void {
    this.boletoActual = { ...boleto };
    this.editando = true;
    this.mensaje = '';
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar este boleto?')) {
      this.apiService.eliminarBoleto(id).subscribe({
        next: () => {
          this.mensaje = 'Boleto eliminado correctamente';
          this.cargarBoletos();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cancelar(): void {
    this.boletoActual = { visitante_id: 0, exposicion_id: 0, fecha: '', precio: 80 };
    this.editando = false;
  }
}
