import { courses } from './data/courses.js';

const courseList = document.querySelector('#course-list');

const createTextElement = (tag, text, className) => {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
};

const formatPrice = (cost) => `${cost.toLocaleString('sv-SE')} kr`;

const createCourseImage = (course) => {
  const image = document.createElement('img');
  image.src = course.image;
  image.alt = course.title;
  image.loading = 'lazy';
  return image;
};

const createCourseCard = (course) => {
  const card = document.createElement('article');
  card.className = 'course-card';

  const body = document.createElement('div');
  body.className = 'course-card-body';
  body.append(
    createTextElement('h3', course.title),
    createTextElement('p', `${course.days} dagar`, 'course-meta'),
    createTextElement('p', formatPrice(course.cost), 'course-price')
  );

  card.append(createCourseImage(course), body);
  return card;
};

const popularCourses = courses.filter((course) => course.popular);
courseList.append(...popularCourses.map(createCourseCard));