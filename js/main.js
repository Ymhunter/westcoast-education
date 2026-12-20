import { courses } from './data/courses.js';

const courseList = document.querySelector('#course-list');

const createCourseCard = (course) => {
  const card = document.createElement('article');
  const title = document.createElement('h3');
  title.textContent = course.title;
  card.append(title);
  return card;
};

courseList.append(...courses.map(createCourseCard));