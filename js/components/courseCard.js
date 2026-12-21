import { createTextElement } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';

export const createCourseImage = (course) => {
  const image = document.createElement('img');
  image.src = course.image;
  image.alt = course.title;
  image.loading = 'lazy';
  return image;
};

export const createCourseCard = (course) => {
  const card = document.createElement('a');
  card.className = 'course-card';
  card.href = `course.html?id=${course.id}`;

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

export const renderCourseList = (container, courseList) => {
  container.append(...courseList.map(createCourseCard));
};