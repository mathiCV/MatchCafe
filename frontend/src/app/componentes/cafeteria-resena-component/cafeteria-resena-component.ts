import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Cafeteria } from '../../model/cafeteria';
import { Consumidor } from '../../model/consumidor';
import { Evento } from '../../model/evento';
import { CafeteriaFavorita } from '../../model/cafeteria-favorita';
import { AsistenciaEvento } from '../../model/asistencia-evento';
import { CafeteriaService } from '../../services/cafeteria-service';
import { ConsumidorService } from '../../services/consumidor-service';
import { EventoService } from '../../services/evento-service';
import { CafeteriaFavoritaService } from '../../services/cafeteria-favorita-service';
import { AsistenciaEventoService } from '../../services/asistencia-evento-service';

@Component({
  selector: 'app-cafeteria-resena-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    MatSnackBarModule,
  ],
  templateUrl: './cafeteria-resena-component.html',
  styleUrl: './cafeteria-resena-component.css',
})
export class CafeteriaResenaComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private cafeteriaService = inject(CafeteriaService);
  private consumidorService = inject(ConsumidorService);
  private eventoService = inject(EventoService);
  private cafeteriaFavoritaService = inject(CafeteriaFavoritaService);
  private asistenciaEventoService = inject(AsistenciaEventoService);

  cafeteriaId = 0;
  consumidorId = 0;
  consumidor: Consumidor | null = null;
  cafeteria: Cafeteria | null = null;

  eventos: Evento[] = [];
  asistenciasEventosIds = new Set<number>();

  cafeteriaFavoritas: CafeteriaFavorita[] = [];
  cafeteriaFavoritaActual: CafeteriaFavorita | null = null;
  favorita = false;
  comentario = '';

  private readonly imagenesDemostrativas = [
    'assets/img/lucio.png',
    'assets/img/barletto.png',
    'assets/img/lapanera.png',
    'assets/img/cordillera.png',
    'assets/img/cafeteria.png',
    'assets/img/mesa_cafe.png',
  ];

  ngOnInit(): void {
    this.cafeteriaId = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.cafeteriaId) {
      this.router.navigate(['/cafeterias']);
      return;
    }

    this.cafeteriaService.listarPorId(this.cafeteriaId).subscribe({
      next: (c) => (this.cafeteria = c),
      error: () => this.router.navigate(['/cafeterias']),
    });

    this.eventoService.filtrarCafeteria(this.cafeteriaId).subscribe({
      next: (evs) => (this.eventos = evs),
    });

    this.cargarConsumidorYDatos();
  }

  private cargarConsumidorYDatos(): void {
    const userId = Number(localStorage.getItem('usuarioId'));
    if (!userId) return;

    this.consumidorService.obtenerIdPropio(userId).pipe(
      switchMap((consId) => {
        this.consumidorId = consId;
        this.cargarResenas();
        this.cargarAsistencias();
        return this.consumidorService.listarPorId(consId);
      })
    ).subscribe({
      next: (perfil) => (this.consumidor = perfil),
    });
  }

  private cargarResenas(): void {
    this.cafeteriaFavoritaService.listar().subscribe((todas) => {
      const deEstaCafeteria = todas.filter((r) => r.cafeteria && r.cafeteria.id === this.cafeteriaId);
      this.cafeteriaFavoritas = deEstaCafeteria.filter((r) => r.comentario && r.comentario.trim().length > 0);

      this.cafeteriaFavoritaActual =
        deEstaCafeteria.find((r) => r.consumidor && r.consumidor.id === this.consumidorId) || null;

      if (this.cafeteriaFavoritaActual) {
        this.favorita = Boolean(this.cafeteriaFavoritaActual.favorita);
        this.comentario = this.cafeteriaFavoritaActual.comentario || '';
      }
    });
  }

  private cargarAsistencias(): void {
    this.asistenciaEventoService.listar().subscribe((todas) => {
      this.asistenciasEventosIds = new Set(
        todas
          .filter((a) => a.consumidor && a.consumidor.id === this.consumidorId && a.evento && a.evento.id != null)
          .map((a) => a.evento.id)
      );
    });
  }

  obtenerImagen(id: number): string {
    const index = Math.abs((id || 1) - 1) % this.imagenesDemostrativas.length;
    return this.imagenesDemostrativas[index];
  }

  alternarFavorita(): void {
    if (!this.consumidorId) return;
    this.favorita = !this.favorita;
    this.guardarCafeteriaFavorita(this.favorita ? 'Marcada como favorita' : 'Quitada de favoritas');
  }

  enviarResena(): void {
    if (!this.comentario.trim()) {
      this.snackBar.open('Ingresa tu reseña antes de enviar.', 'Cerrar', { duration: 2500 });
      return;
    }
    this.guardarCafeteriaFavorita('Reseña enviada correctamente.');
  }

  private guardarCafeteriaFavorita(mensajeExito: string): void {
    const cafeteriaFavorita = new CafeteriaFavorita();
    if (this.cafeteriaFavoritaActual && this.cafeteriaFavoritaActual.id) {
      cafeteriaFavorita.id = this.cafeteriaFavoritaActual.id;
    }
    cafeteriaFavorita.favorita = this.favorita;
    cafeteriaFavorita.comentario = this.comentario.trim();
    cafeteriaFavorita.consumidor = { id: this.consumidorId } as Consumidor;
    cafeteriaFavorita.cafeteria = { id: this.cafeteriaId } as Cafeteria;

    const request$ = this.cafeteriaFavoritaActual && this.cafeteriaFavoritaActual.id
      ? this.cafeteriaFavoritaService.update(cafeteriaFavorita)
      : this.cafeteriaFavoritaService.insert(cafeteriaFavorita);

    request$.subscribe({
      next: () => {
        this.snackBar.open(mensajeExito, 'OK', { duration: 2500 });
        this.cargarResenas();
      },
      error: () => {
        this.snackBar.open('No se pudo guardar la reseña.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  yaInscrito(eventoId: number): boolean {
    return this.asistenciasEventosIds.has(eventoId);
  }

  registrarAsistencia(evento: Evento): void {
    if (!this.consumidorId || this.yaInscrito(evento.id)) return;

    const asistenciaEvento = new AsistenciaEvento();
    asistenciaEvento.fechaRegistro = new Date().toISOString().slice(0, 10) as any;
    asistenciaEvento.consumidor = { id: this.consumidorId } as Consumidor;
    asistenciaEvento.evento = { id: evento.id } as Evento;

    this.asistenciaEventoService.insert(asistenciaEvento).subscribe({
      next: () => {
        this.asistenciasEventosIds.add(evento.id);
        this.snackBar.open(`Asistencia registrada en "${evento.titulo}"`, 'OK', { duration: 2500 });
      },
      error: () => {
        this.snackBar.open('No se pudo registrar la asistencia.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  cerrarSesion(): void {
    localStorage.clear();
    this.router.navigate(['/acceder']);
  }
}
