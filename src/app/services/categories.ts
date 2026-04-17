import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Categories {
  categories=[
    {
      id:1,
      name:'Web Development',
      description:'Learn web development from scratch',
      image:'https://cdn-icons-png.flaticon.com/512/5968/5968292.png'
    }
    ,
    {
      id:2,
      name:'Mobile Development',
      description:'Learn mobile development from scratch',
      image:'https://cdn-icons-png.flaticon.com/512/888/888857.png'
    }
    ,
    {
      id:3,
      name:'Data Science',
      description:'Learn data science from scratch',
      image:'https://cdn-icons-png.flaticon.com/512/5968/5968322.png'
    }     
  ];
  constructor() {}
  getCategories(){
    return this.categories;
  }
}
