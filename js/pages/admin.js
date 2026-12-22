import { requireAdmin } from '../services/authService.js';
import { COURSE_TYPES, addCourse, getCourseImages, getCourses } from '../services/courseService.js';
import { getBookingsByCourse } from '../services/bookingService.js';
import { createTextElement, fillSelect } from '../utils/dom.js';
import { formatDate } from '../utils/format.js';
import { handleFormSubmit } from '../utils/form.js';

const TABLE_HEADINGS = ['Kund', 'E-post', 'Mobil', 'Form', 'Datum'];

const form = document.querySelector('#course-form');
const bookingList = document.querySelector('#booking-list');

const toCourse = (data) => ({
  title: data.title.trim(),
  courseNumber: data.courseNumber.trim().toUpperCase(),
  days: Number(data.days),
  cost: Number(data.cost),
  image: data.image,
  dates: [data.date],
  classroom: data.classroom === 'on',
  distance: data.distance === 'on',
  popular: data.popular === 'on',
});

const createBookingRow = (booking) => {
  const row = document.createElement('tr');
  const cells = [
    booking.customerName,
    booking.email,
    booking.mobile,
    COURSE_TYPES[booking.type],
    formatDate(booking.date),
  ];
  row.append(...cells.map((cell) => createTextElement('td', cell)));
  return row;
};

const createBookingTable = (bookings) => {
  if (bookings.length === 0) return createTextElement('p', 'Inga bokningar än.', 'course-meta');

  const headRow = document.createElement('tr');
  headRow.append(...TABLE_HEADINGS.map((heading) => createTextElement('th', heading)));

  const table = document.createElement('table');
  table.createTHead().append(headRow);
  table.createTBody().append(...bookings.map(createBookingRow));

  const wrapper = document.createElement('div');
  wrapper.className = 'table-wrapper';
  wrapper.append(table);
  return wrapper;
};

const createCourseBookings = (course) => {
  const bookings = getBookingsByCourse(course.id);
  const details = document.createElement('details');
  details.className = 'admin-course';
  details.append(
    createTextElement('summary', `${course.title} (${course.courseNumber}) · ${bookings.length} bokningar`),
    createBookingTable(bookings)
  );
  return details;
};

const renderCourseBookings = () => {
  bookingList.replaceChildren(...getCourses().map(createCourseBookings));
};

const handleAddCourse = (data) => {
  const course = addCourse(toCourse(data));
  form.reset();
  renderCourseBookings();
  return `${course.title} är tillagd.`;
};

const init = () => {
  if (!requireAdmin()) return;

  fillSelect(
    form.elements.image,
    getCourseImages().map((image) => [image, image.replace('images/', '')])
  );
  renderCourseBookings();
  handleFormSubmit(form, handleAddCourse);
};

init();