import { courses } from '../data/courses.js';

export const COURSE_TYPES = {
  classroom: 'Klassrum',
  distance: 'Distans',
};

export const getCourses = () => courses;

export const getPopularCourses = () => getCourses().filter((course) => course.popular);

export const getCourseById = (id) => getCourses().find((course) => course.id === Number(id));

export const getCourseTypes = (course) => Object.keys(COURSE_TYPES).filter((type) => course[type]);