import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Exposicion } from '../models/exposicion.model';
import { Obra } from '../models/obra.model';
import { Visitante } from '../models/visitante.model';
import { Boleto } from '../models/boleto.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3001/api';

  constructor(private http: HttpClient) {}

  // Exposiciones
  getExposiciones(): Observable<Exposicion[]> {
    return this.http.get<Exposicion[]>(`${this.apiUrl}/exposiciones`);
  }
  crearExposicion(data: Exposicion): Observable<Exposicion> {
    return this.http.post<Exposicion>(`${this.apiUrl}/exposiciones`, data);
  }
  actualizarExposicion(id: number, data: Exposicion): Observable<Exposicion> {
    return this.http.put<Exposicion>(`${this.apiUrl}/exposiciones/${id}`, data);
  }
  eliminarExposicion(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/exposiciones/${id}`);
  }

  // Obras
  getObras(): Observable<Obra[]> {
    return this.http.get<Obra[]>(`${this.apiUrl}/obras`);
  }
  crearObra(data: Obra): Observable<Obra> {
    return this.http.post<Obra>(`${this.apiUrl}/obras`, data);
  }
  actualizarObra(id: number, data: Obra): Observable<Obra> {
    return this.http.put<Obra>(`${this.apiUrl}/obras/${id}`, data);
  }
  eliminarObra(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/obras/${id}`);
  }

  // Visitantes
  getVisitantes(): Observable<Visitante[]> {
    return this.http.get<Visitante[]>(`${this.apiUrl}/visitantes`);
  }
  crearVisitante(data: Visitante): Observable<Visitante> {
    return this.http.post<Visitante>(`${this.apiUrl}/visitantes`, data);
  }
  actualizarVisitante(id: number, data: Visitante): Observable<Visitante> {
    return this.http.put<Visitante>(`${this.apiUrl}/visitantes/${id}`, data);
  }
  eliminarVisitante(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/visitantes/${id}`);
  }

  // Boletos
  getBoletos(): Observable<Boleto[]> {
    return this.http.get<Boleto[]>(`${this.apiUrl}/boletos`);
  }
  crearBoleto(data: Boleto): Observable<Boleto> {
    return this.http.post<Boleto>(`${this.apiUrl}/boletos`, data);
  }
  actualizarBoleto(id: number, data: Boleto): Observable<Boleto> {
    return this.http.put<Boleto>(`${this.apiUrl}/boletos/${id}`, data);
  }
  eliminarBoleto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/boletos/${id}`);
  }
}
