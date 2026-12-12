
const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo } = require('./app');

// Test 1: Student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

// Test 2: Student Name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.name, 'Sara Khan');
});

// Test 3: Student Course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.course, 'Computer Science');
});

// Test 4: Student Semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);
});
