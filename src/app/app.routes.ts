import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TareaListComponent } from './components/tarea-list/tarea-list.component';
import { TareaFormComponent } from './components/tarea-form/tarea-form.component';
import { CursoListComponent } from './components/curso-list/curso-list.component';
import { CursoFormComponent } from './components/curso-form/curso-form.component';

export const routes: Routes = [
  // Ruta inicial ahora apunta al Home
  { path: '', component: HomeComponent },
  
  // Rutas de Tareas
  { path: 'tareas', component: TareaListComponent },
  { path: 'tareas/nueva', component: TareaFormComponent },
  { path: 'tareas/:id/editar', component: TareaFormComponent },
  
  // Rutas de Cursos
  { path: 'cursos', component: CursoListComponent },
  { path: 'cursos/nuevo', component: CursoFormComponent },
  { path: 'cursos/:id/editar', component: CursoFormComponent },

  // Redirección para rutas no encontradas (opcional)
  { path: '**', redirectTo: '' }
];