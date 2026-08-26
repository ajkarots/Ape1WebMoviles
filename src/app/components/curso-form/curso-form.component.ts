import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-curso-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './curso-form.component.htmL',
  styleUrl: './curso-form.component.css', // Puedes reusar el mismo CSS de tarea-form
})
export class CursoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cursoService = inject(CursoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  idCurso: number | null = null;

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    descripcion: ['']
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.idCurso = Number(idParam);
      this.cursoService.obtenerPorId(this.idCurso).subscribe((curso) => {
        this.form.patchValue(curso);
      });
    }
  }

  guardar(): void {
    if (this.form.invalid) return;
    const valor = this.form.getRawValue();

    const peticion = this.idCurso
      ? this.cursoService.actualizar(this.idCurso, valor)
      : this.cursoService.crear(valor);

    peticion.subscribe(() => this.router.navigate(['/cursos']));
  }
}