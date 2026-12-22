import { requireLogin } from '../services/authService.js';
import { COURSE_TYPES, getCourseById, getCourseTypes } from '../services/courseService.js';
import { createBooking } from '../services/bookingService.js';
import { createTextElement, fillSelect } from '../utils/dom.js';
import { formatDate, formatPrice } from '../utils/format.js';
import { handleFormSubmit } from '../utils/form.js';

const user = requireLogin();
const params = new URLSearchParams(location.search);
const course = getCourseById(params.get('id'));
const form = document.querySelector('#booking-form');
const summary = document.querySelector('#booking-summary');

const renderSummary = () => {
  summary.append(
    createTextElement('h2', course.title),
    createTextElement('p', `${course.courseNumber} · ${course.days} dagar · ${formatPrice(course.cost)}`, 'course-meta')
  );
};

const prefillForm = () => {
  form.elements.customerName.value = user.name;
  form.elements.email.value = user.email;
  fillSelect(
    form.elements.type,
    getCourseTypes(course).map((type) => [type, COURSE_TYPES[type]]),
    params.get('type')
  );
  fillSelect(
    form.elements.date,
    course.dates.map((date) => [date, formatDate(date)])
  );
};

const showConfirmation = (booking) => {
  form.replaceWith(
    createTextElement(
      'p',
      `Tack ${booking.customerName}! Din bokning är klar. En bekräftelse skickas till ${booking.email}.`,
      'form-success'
    )
  );
};

const renderNotFound = () => {
  summary.append(createTextElement('p', 'Kursen hittades inte.'));
  form.remove();
};

const init = () => {
  if (!user) return;
  if (!course) return renderNotFound();

  renderSummary();
  prefillForm();
  handleFormSubmit(form, (data) => {
    showConfirmation(createBooking({ ...data, userId: user.id, courseId: course.id }));
  });
};

init();