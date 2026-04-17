import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Courses {
  courses=[
    {
      id:1,
      name:'Angular',
      description:'Learn Angular from scratch',
      price:100,
      image:'https://angular.io/assets/images/logos/angular/angular.png'  
      
    }
    ,
    {
      id:2,
      name:'React',
      description:'Learn React from scratch',
      price:100,
      image:'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'
    }
    ,
    {
      id:3,
      name:'Vue',
      description:'Learn Vue from scratch',
      price:100,
      image:'https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg'
    }     
  ];
  getCoursesByCatId(id:number){
    return this.courses.filter(course=>course.id===id);

  }
  getCoursesById(courseId:number){
    {
      return this.courses.find(course=>course.id===courseId);
    }
  }
}
