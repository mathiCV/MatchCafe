import { Evento } from './evento';
import { Consumidor } from './consumidor';

export class AsistenciaEvento {
  id?: number;
  fechaRegistro: string;
  consumidor: Consumidor;
  evento: Evento;
}
