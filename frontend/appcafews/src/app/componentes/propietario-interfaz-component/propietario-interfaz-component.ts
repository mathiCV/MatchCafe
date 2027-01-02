import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { PropietarioCafeteria } from '../../model/propietario-cafeteria';
import { Cafeteria } from '../../model/cafeteria';
import { Evento } from '../../model/evento';
import { CafeteriaFavorita } from '../../model/cafeteria-favorita';
import { PropietarioCafeteriaService } from '../../services/propietario-cafeteria-service';
import { CafeteriaService } from '../../services/cafeteria-service';
import { EventoService } from '../../services/evento-service';
import { CafeteriaFavoritaService } from '../../services/cafeteria-favorita-service';

@Component({
  selector: 'app-propietario-interfaz-component',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatExpansionModule,
    MatChipsModule,
    MatDividerModule,
  ],
  templateUrl: './propietario-interfaz-component.html',
  styleUrls: ['./propietario-interfaz-component.css'],
})
export class PropietarioInterfazComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private propietarioService = inject(PropietarioCafeteriaService);
  private cafeteriaService = inject(CafeteriaService);
  private eventoService = inject(EventoService);
  private favoritaService = inject(CafeteriaFavoritaService);

  propietario: PropietarioCafeteria | null = null;
  misCafeterias: Cafeteria[] = [];
  misEventos: Evento[] = [];

  filtroActivo: string | null = null;
  showCafesBlock = true;
  busquedaEjecutada = false;

  resultadosEventos: Evento[] = [];
  resultadosFavoritas: CafeteriaFavorita[] = [];

  formFechaEstado = this.fb.group({
    cafeteriaId: [null as number | null, Validators.required],
    fecha: ['', Validators.required],
    estado: ['ACTIVO', Validators.required],
  });

  formRango = this.fb.group({
    cafeteriaId: [null as number | null, Validators.required],
    inicio: ['', Validators.required],
    fin: ['', Validators.required],
  });

  formCafeteria = this.fb.group({
    cafeteriaId: [null as number | null, Validators.required],
  });

  formFavorita = this.fb.group({
    cafeteriaId: [null as number | null, Validators.required],
  });

  private readonly imagenesDemo = [
    'assets/img/lucio.png',
    'assets/img/barletto.png',
    'assets/img/lapanera.png',
    'assets/img/cordillera.png',
    'assets/img/cafeteria.png',
    'assets/img/mesa_cafe.png',
  ];

  ngOnInit(): void {
    const userId = Number(localStorage.getItem('usuarioId'));
    if (!userId) return;

    this.propietarioService.obtenerIdPropio(userId).pipe(
      switchMap((propId) => {
        localStorage.setItem('propietarioId', String(propId));
        return forkJoin({
          perfil: this.propietarioService.listarPorId(propId),
          cafeterias: this.cafeteriaService.listarPorPropietario(propId),
        });
      }),
      switchMap(({ perfil, cafeterias }) => {
        this.propietario = perfil;
        this.misCafeterias = cafeterias;

        if (cafeterias.length > 0) {
          const defaultId = cafeterias[0].id;
          this.formFechaEstado.patchValue({ cafeteriaId: defaultId });
          this.formRango.patchValue({ cafeteriaId: defaultId });
          this.formCafeteria.patchValue({ cafeteriaId: defaultId });
          this.formFavorita.patchValue({ cafeteriaId: defaultId });

          return forkJoin(cafeterias.map((c) => this.eventoService.filtrarCafeteria(c.id)));
        }
        return of([]);
      })
    ).subscribe({
      next: (gruposEventos) => {
        this.misEventos = gruposEventos.flat();
      },
    });
  }

  obtenerImagen(id: number): string {
    const index = Math.abs((id || 1) - 1) % this.imagenesDemo.length;
    return this.imagenesDemo[index];
  }

  mostrarCafeterias(): void {
    this.showCafesBlock = true;
    this.filtroActivo = null;
  }

  goFilter(filtro: string): void {
    this.filtroActivo = filtro;
    this.showCafesBlock = false;
    this.busquedaEjecutada = false;
    this.resultadosEventos = [];
    this.resultadosFavoritas = [];
  }

  buscarFechaEstado(): void {
    if (this.formFechaEstado.invalid) return;
    const f = this.formFechaEstado.value;
    this.eventoService
      .filtrarFechaEstado(Number(f.cafeteriaId), f.estado!, f.fecha!)
      .subscribe((r) => {
        this.resultadosEventos = r;
        this.busquedaEjecutada = true;
      });
  }

  buscarRango(): void {
    if (this.formRango.invalid) return;
    const f = this.formRango.value;
    this.eventoService
      .filtrarRango(Number(f.cafeteriaId), f.inicio!, f.fin!)
      .subscribe((r) => {
        this.resultadosEventos = r;
        this.busquedaEjecutada = true;
      });
  }

  buscarCafeteria(): void {
    if (this.formCafeteria.invalid) return;
    const id = Number(this.formCafeteria.value.cafeteriaId);
    this.eventoService.filtrarCafeteria(id).subscribe((r) => {
      this.resultadosEventos = r;
      this.busquedaEjecutada = true;
    });
  }

  buscarFavorita(): void {
    if (this.formFavorita.invalid) return;
    const id = Number(this.formFavorita.value.cafeteriaId);
    this.favoritaService.listar().subscribe((todas) => {
      this.resultadosFavoritas = todas.filter(
        (cf) => cf.cafeteria && cf.cafeteria.id === id && (cf.favorita || cf.comentario)
      );
      this.busquedaEjecutada = true;
    });
  }

  cerrarSesion(): void {
    localStorage.clear();
    this.router.navigate(['/acceder']);
  }
}
