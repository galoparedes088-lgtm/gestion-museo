export interface Boleto {
  boleto_id?: number;
  visitante_id: number;
  exposicion_id: number;
  fecha: string;
  precio: number;
  visitante_nombre?: string;
  visitante_documento?: string;
  exposicion_nombre?: string;
}
