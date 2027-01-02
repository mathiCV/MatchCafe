import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CafeteriaService } from '../../services/cafeteria-service';
import { PropietarioCafeteriaService } from '../../services/propietario-cafeteria-service';

@Component({
  selector: 'app-propietario-registrar-cafeteria',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
  ],
  templateUrl: './propietario-registrar-cafeteria-component.html',
  styleUrls: ['./propietario-registrar-cafeteria-component.css'],
})
export class PropietarioRegistrarCafeteriaComponent {
  private fb = inject(FormBuilder);
  private cafeteriaService = inject(CafeteriaService);
  private propietarioService = inject(PropietarioCafeteriaService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  cafeteriaForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    direccion: ['', Validators.required],
    telefono: ['', Validators.required],
    horarioAtencion: ['', Validators.required],
    aforo: [20, [Validators.required, Validators.min(1)]],
  });

  onSubmit(): void {
    if (this.cafeteriaForm.invalid) {
      this.cafeteriaForm.markAllAsTouched();
      this.snackBar.open('Completa todos los campos obligatorios.', 'Cerrar', { duration: 3000 });
      return;
    }

    const userId = Number(localStorage.getItem('usuarioId'));
    this.propietarioService.obtenerIdPropio(userId).pipe(
      switchMap((propietarioId) => {
        const payload: any = {
          ...this.cafeteriaForm.value,
          propietarioCafeteria: { id: propietarioId },
        };
        return this.cafeteriaService.insert(payload);
      })
    ).subscribe({
      next: () => {
        this.snackBar.open('Cafetería registrada correctamente.', 'OK', { duration: 2500 });
        this.router.navigate(['/propietariointerfaz']);
      },
      error: () => {
        this.snackBar.open('Error al registrar la cafetería.', 'Cerrar', { duration: 3000 });
      },
    });
  }
}
