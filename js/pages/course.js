import { COURSE_TYPES, getCourseById, getCourseTypes } from '../services/courseService.js';
import { createCourseImage } from '../components/courseCard.js';
import { createTextElement } from '../utils/dom.js';
import { formatDate, formatPrice } from '../utils/format.js';

const container = document.querySelector('#course-details');
const courseId = new URLSearchParams(location.search).get('id');

const createDetailList = (course) => {
  const details = [
    ['Kursnummer', course.courseNumber],
    ['Längd', `${course.days} dagar`],
    ['Form', getCourseTypes(course).map((type) => COURSE_TYPES[type]).join(' och ')],
    ['Datum', course.dates.map(formatDate).join(', ')],
    ['Pris', formatPrice(course.cost)],
  ];

  const list = document.createElement('dl');
  list.className = 'detail-list';
  details.forEach(([label, value]) => {
    list.append(createTextElement('dt', label), createTextElement('dd', value));
  });
  return list;
};

const createBookingLink = (course, type) => {
  const link = createTextElement('a', `Boka ${COURSE_TYPES[type].toLowerCase()}`, 'button button-primary');
  link.href = `booking.html?id=${course.id}&type=${type}`;
  return link;
};

const renderCourse = (course) => {
  document.title = `${course.title} | WestCoast Education`;

  const actions = document.createElement('div');
  actions.className = 'booking-actions';
  actions.append(...getCourseTypes(course).map((type) => createBookingLink(course, type)));

  const body = document.createElement('div');
  body.className = 'course-details-body';
  body.append(createTextElement('h1', course.title), createDetailList(course), actions);

  container.append(createCourseImage(course), body);
};

const renderNotFound = () => {
  container.append(createTextElement('p', 'Kursen hittades inte.', 'course-details-body'));
};

const course = getCourseById(courseId);
course ? renderCourse(course) : renderNotFound();