export function calculateClassAverage(students, courseId) {
  let total = 0;
  let count = 0;

  students.forEach(student => {
    const course = student.courses.find(c => c.courseId === courseId);
    if (course) {
      total += course.grade;
      count++;
    }
  });

  return count === 0 ? 0 : total / count;
}

export function findTopStudent(students) {
  return students.reduce((best, current) => {
    return current.getAverage() > best.getAverage() ? current : best;
  });
}

export function filterStudents(students, criteriaFn) {
  return students.filter(criteriaFn);
}
