import { courses as initialCourses } from '../data/courses.js';
import { loadData, saveData } from '../utils/storage.js';

const COURSES_KEY = 'courses';

export const COURSE_TYPES = {
  classroom: 'Klassrum',
  distance: 'Distans',
};

export const getCourses = () => loadData(COURSES_KEY, initialCourses);

export const getPopularCourses = () => getCourses().filter((course) => course.popular);

export const getCourseById = (id) => getCourses().find((course) => course.id === Number(id));

export const getCourseTypes = (course) => Object.keys(COURSE_TYPES).filter((type) => course[type]);

export const getCourseImages = () => [...new Set(getCourses().map((course) => course.image))];

const courseNumberExists = (courseNumber) => getCourses().some((course) => course.courseNumber === courseNumber);

export const addCourse = (courseData) => {
  if (courseNumberExists(courseData.courseNumber)) throw new Error('Kursnumret finns redan.');
  if (getCourseTypes(courseData).length === 0) throw new Error('Välj klassrum, distans eller båda.');

  const course = { id: Date.now(), ...courseData };
  saveData(COURSES_KEY, [...getCourses(), course]);
  return course;
};