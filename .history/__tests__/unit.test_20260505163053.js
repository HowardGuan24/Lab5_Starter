// unit.test.js

import {
  isPhoneNumber,
  isEmail,
  isStrongPassword,
  isDate,
  isHexColor,
} from '../code-to-unit-test/unit-test-me';

import { functions } from '../code-to-unit-test/unit-test-me.js';


test('(123)456-7890 return true', () => {
  expect(functions.isPhoneNumber('(123)456-7890')).toBe(true);
});
test('123-456-7890 return true', () => {
  expect(functions.isPhoneNumber('123-456-7890')).toBe(true);
});
test('1234567890  return false', () => {
  expect(functions.isPhoneNumber('1234567890')).toBe(false);
});
test('abc-def-ghij return false', () => {
  expect(functions.isPhoneNumber('abc-def-ghij')).toBe(false);
});


test('test@ucsd.edu return true', () => {
  expect(functions.isEmail('test@ucsd.edu')).toBe(true);
});
test('a@b.com return true', () => {
  expect(functions.isEmail('a@b.com')).toBe(true);
});
test('test@ucsd (无后缀) return false', () => {
  expect(functions.isEmail('test@ucsd')).toBe(false);
});
test('@example.com (无用户名) return false', () => {
  expect(functions.isEmail('@example.com')).toBe(false);
});


test('Pass123 return true', () => {
  expect(functions.isStrongPassword('Pass123')).toBe(true);
});
test(' a_12 return true', () => {
  expect(functions.isStrongPassword('a_12')).toBe(true);
});
test(' 1abc return false', () => {
  expect(functions.isStrongPassword('1abc')).toBe(false);
});
test(' abc return false', () => {
  expect(functions.isStrongPassword('abc')).toBe(false);
});


test(' 12/25/2026 return  true', () => {
  expect(functions.isDate('12/25/2026')).toBe(true);
});
test(' 1/1/2000 return true', () => {
  expect(functions.isDate('1/1/2000')).toBe(true);
});
test(' 2026/12/25 return false', () => {
  expect(functions.isDate('2026/12/25')).toBe(false);
});
test(' 12-25-2026 return false', () => {
  expect(functions.isDate('12-25-2026')).toBe(false);
});


test(' #FFFFFF return true', () => {
  expect(functions.isHexColor('#FFFFFF')).toBe(true);
});
test(' #abc return true', () => {
  expect(functions.isHexColor('#abc')).toBe(true);
});
test(' #GGGGGG return false', () => {
  expect(functions.isHexColor('#GGGGGG')).toBe(false);
});
test(' 1234  return false', () => {
  expect(functions.isHexColor('1234')).toBe(false);
});