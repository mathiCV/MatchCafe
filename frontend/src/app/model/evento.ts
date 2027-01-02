import {Cafeteria} from './cafeteria';

export class Evento {
  id : number ;
  titulo : string;
  descripcion : string;
  estado: string;
  fechaInicio : Date;
  fechaFin : Date;
  cantidadParticipantes: number;
  cafeteria : Cafeteria;
}
