import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Curso } from '../models/curso.model';
import { API_URL } from '../core/constants';
import { Observable , tap } from 'rxjs';

/**
 * Servicio de solo lectura: ilustra que una misma vista puede combinar
 * datos de más de un endpoint (aquí, /tareas y /cursos).
 */
@Injectable({ providedIn: 'root' })
export class CursoService {
  private http = inject(HttpClient);
  private readonly endpoint = `${API_URL}/cursos`;

  readonly cursos = signal<Curso[]>([]);

  /** GET /cursos */
  cargarCursos(): void {
    this.http.get<Curso[]>(this.endpoint).subscribe((data) => this.cursos.set(data));
  }

  /** GET /cursos/:id — obtiene un curso puntual (para el formulario de edición). */
  obtenerPorId(id: number): Observable<Curso> {
    return this.http.get<Curso>(`${this.endpoint}/${id}`);
  }

  /** POST /cursos — crea un nuevo curso y refresca la lista. */
  crear(curso: Curso): Observable<Curso> {
    return this.http.post<Curso>(this.endpoint, curso).pipe(tap(() => this.cargarCursos()));
  }

  /** PUT /cursos/:id — reemplaza un curso existente y refresca la lista. */
  actualizar(id: number, curso: Curso): Observable<Curso> {
    return this.http
      .put<Curso>(`${this.endpoint}/${id}`, curso)
      .pipe(tap(() => this.cargarCursos()));
  }
  
  /** DELETE /cursos/:id — elimina un curso y refresca la lista. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`).pipe(tap(() => this.cargarCursos()));
  }
}
