import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Cafeteria } from '../../model/cafeteria';
import { EventoService } from '../../services/evento-service';
import { CafeteriaService } from '../../services/cafeteria-service';
import { PropietarioCafeteriaService } from '../../services/propietario-cafeteria-service';

@Component({
  selector: 'app-propietario-registrar-evento',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
  ],
  templateUrl: './propietario-registrar-evento-component.html',
  styleUrls: ['./propietario-registrar-evento-component.css'],
})
export class PropietarioRegistrarEventoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private eventoService = inject(EventoService);
  private cafeteriaService = inject(CafeteriaService);
  private propietarioService = inject(PropietarioCafeteriaService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  cafeterias: Cafeteria[] = [];
  errorMsg = '';

  eventoForm: FormGroup = this.fb.group({
    cafeteriaId: [null as number | null, Validators.required],
    titulo: ['', Validators.required],
    descripcion: ['', Validators.required],
    estado: ['ACTIVO', Validators.required],
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required],
    cantidadParticipantes: [20, [Validators.required, Validators.min(1)]],
  });
  ngOnInit(): void {
    const userId = Number(localStorage.getItem('usuarioId'));
    if (!userId) return;

    this.propietarioService.obtenerIdPropio(userId).pipe(
      switchMap((propId) => this.cafeteriaService.listarPorPropietario(propId))
    ).subscribe((lista) => {
      this.cafeterias = lista;
      if (lista.length > 0) {
        this.eventoForm.patchValue({ cafeteriaId: lista[0].id });
      }
    });
  }

  onSubmit(): void {
    if (this.eventoForm.invalid) {
      this.eventoForm.markAllAsTouched();
      this.errorMsg = 'Por favor completa todos los campos del evento.';
      return;
    }

    const f = this.eventoForm.value;
    if (f.fechaFin < f.fechaInicio) {
      this.errorMsg = 'La fecha de fin no puede ser anterior a la fecha de inicio.';
      return;
    }
    const payload: any = {
      titulo: f.titulo,
      descripcion: f.descripcion,
      estado: f.estado,
      fechaInicio: f.fechaInicio,
      fechaFin: f.fechaFin,
      cantidadParticipantes: Number(f.cantidadParticipantes),
      cafeteria: { id: Number(f.cafeteriaId) },
    };
    this.eventoService.insert(payload).subscribe({
      next: () => {
        this.snackBar.open('Evento publicado correctamente.', 'OK', { duration: 2500 });
        this.router.navigate(['/propietariointerfaz']);
      },
      error: () => {
        this.errorMsg = 'Ocurrió un error al registrar el evento.';
      },
    });
  }
}
