import { courses } from './data/courses.js';

const courseList = document.querySelector('#course-list');

const createTextElement = (tag, text) => {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
};

const createCourseCard = (course) => {
  const card = document.createElement('article');
  card.append(
    createTextElement('h3', course.title),
    createTextElement('p', `${course.days} dagar`)
  );
  return card;
};

courseList.append(...courses.map(createCourseCard));