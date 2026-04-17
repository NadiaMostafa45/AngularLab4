import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Courses } from '../../services/courses';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-course-details',
  imports: [CommonModule],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails {
   course: any;

  constructor(
    private route: ActivatedRoute,
    private courseService: Courses
  ) {}

  ngOnInit() {
    let id = this.route.snapshot.paramMap.get('id');
    this.course = this.courseService.getCoursesById(Number(id));
  }
}
