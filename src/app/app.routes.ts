import { Routes } from '@angular/router';

import { Categories } from './components/categories/categories';
import { CourseDetails } from './components/course-details/course-details';
import { Courses } from './components/courses/courses';
import { NotFound } from './components/not-found/not-found';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },

  { path: 'courses', component: Courses },
  { path: 'categories', component: Categories },

  { path: 'courses/:id', component: CourseDetails },

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: '**', component: NotFound }
];