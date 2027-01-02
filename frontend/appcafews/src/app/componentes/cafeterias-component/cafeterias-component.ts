import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Cafeteria } from '../../model/cafeteria';
import { Consumidor } from '../../model/consumidor';
import { CafeteriaFavorita } from '../../model/cafeteria-favorita';
import { CafeteriaService } from '../../services/cafeteria-service';
import { ConsumidorService } from '../../services/consumidor-service';
import { CafeteriaFavoritaService } from '../../services/cafeteria-favorita-service';

@Component({
  selector: 'app-cafeterias-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: './cafeterias-component.html',
  styleUrl: './cafeterias-component.css',
})
export class CafeteriasComponent implements OnInit {
  private cafeteriaService = inject(CafeteriaService);
  private consumidorService = inject(ConsumidorService);
  private cafeteriaFavoritaService = inject(CafeteriaFavoritaService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);

  consumidorId = 0;
  consumidor: Consumidor | null = null;
  cafeterias: Cafeteria[] = [];
  favoritasMap = new Map<number, CafeteriaFavorita>();
  favoritasIds = new Set<number>();

  busqueda = '';
  soloFavoritas = false;
  cargando = true;

  private readonly imagenesDemo = [
    'assets/img/lucio.png',
    'assets/img/barletto.png',
    'assets/img/lapanera.png',
    'assets/img/cordillera.png',
    'assets/img/cafeteria.png',
    'assets/img/mesa_cafe.png',
  ];

  ngOnInit(): void {
    this.cargarCatalogo();
    this.cargarPerfilYFavoritas();
  }

  private cargarCatalogo(): void {
    this.cargando = true;
    this.cafeteriaService.listar().subscribe({
      next: (lista) => {
        this.cafeterias = lista;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  private cargarPerfilYFavoritas(): void {
    const userId = Number(localStorage.getItem('usuarioId'));
    if (!userId) return;

    this.consumidorService.obtenerIdPropio(userId).pipe(
      switchMap((consumidorId) => {
        this.consumidorId = consumidorId;
        localStorage.setItem('consumidorId', String(consumidorId));
        this.cargarFavoritas(consumidorId);
        return this.consumidorService.listarPorId(consumidorId);
      })
    ).subscribe({
      next: (perfil) => (this.consumidor = perfil),
    });
  }
  private cargarFavoritas(consumidorId: number): void {
    this.cafeteriaFavoritaService.listarPorConsumidor(consumidorId).subscribe((favs) => {
      this.favoritasMap.clear();
      this.favoritasIds.clear();
      for (const f of favs) {
        if (f.cafeteria && f.cafeteria.id != null) {
          this.favoritasMap.set(f.cafeteria.id, f);
          if (f.favorita) {
            this.favoritasIds.add(f.cafeteria.id);
          }
        }
      }
    });
  }
  alternarFavorita(cafe: Cafeteria, event: Event): void {
    event.stopPropagation(); // evita abrir la cafeteria
    if (!this.consumidorId) return;

    const existente = this.favoritasMap.get(cafe.id);
    const nuevoEstado = !this.esFavorita(cafe.id);

    const cafeteriaFavorita = new CafeteriaFavorita();
    if (existente && existente.id) {
      cafeteriaFavorita.id = existente.id;
    }
    cafeteriaFavorita.favorita = nuevoEstado;
    cafeteriaFavorita.comentario = existente ? (existente.comentario || '') : '';
    cafeteriaFavorita.consumidor = { id: this.consumidorId } as Consumidor;
    cafeteriaFavorita.cafeteria = { id: cafe.id } as Cafeteria;

    const request$ = existente && existente.id
      ? this.cafeteriaFavoritaService.update(cafeteriaFavorita)
      : this.cafeteriaFavoritaService.insert(cafeteriaFavorita);

    request$.subscribe({
      next: () => {
        this.cargarFavoritas(this.consumidorId);
        this.snackBar.open(
          nuevoEstado ? `"${cafe.nombre}" añadida a favoritas` : `"${cafe.nombre}" quitada de favoritas`,
          'OK',
          { duration: 2200 }
        );
      },
      error: () => {
        this.snackBar.open('No se pudo actualizar favorita.', 'Cerrar', { duration: 2500 });
      },
    });
  }

  get cafeteriasFiltradas(): Cafeteria[] {
    const termino = this.busqueda.trim().toLowerCase();
    return this.cafeterias.filter((c) => {
      if (this.soloFavoritas && !this.favoritasIds.has(c.id)) {
        return false;
      }
      if (!termino) return true;
      return (
        c.nombre.toLowerCase().includes(termino) ||
        c.direccion.toLowerCase().includes(termino) ||
        c.descripcion.toLowerCase().includes(termino) ||
        c.horarioAtencion.toLowerCase().includes(termino)
      );
    });
  }
  obtenerImagen(id: number): string {
    const index = Math.abs((id || 1) - 1) % this.imagenesDemo.length;
    return this.imagenesDemo[index];
  }

  esFavorita(id: number): boolean {
    return this.favoritasIds.has(id);
  }

  verDetalle(cafeteriaId: number): void {
    this.router.navigate(['/cafeteria-resena', cafeteriaId]);
  }
  cerrarSesion(): void {
    localStorage.clear();
    this.router.navigate(['/acceder']);
  }
}
