import { getPopularCourses } from '../services/courseService.js';
import { renderCourseList } from '../components/courseCard.js';

renderCourseList(document.querySelector('#course-list'), getPopularCourses());