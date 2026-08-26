import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-curso-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './curso-list.component.html',
  styleUrl: './curso-list.component.css',
})
export class CursoListComponent implements OnInit {
  private cursoService = inject(CursoService);

  readonly cursos = this.cursoService.cursos;

  ngOnInit(): void {
    this.cursoService.cargarCursos();
  }

  eliminar(id: number | undefined): void {
    if (id === undefined) return;
    if (confirm('¿Eliminar este curso? Esto podría afectar las tareas asociadas.')) {
      this.cursoService.eliminar(id).subscribe();
    }
  }
}