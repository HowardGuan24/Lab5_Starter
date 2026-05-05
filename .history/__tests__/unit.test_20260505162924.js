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

/**
 * 3. isStrongPassword 测试
 * 要求：字母开头，4-15位，仅限字母数字下划线
 */
test('强密码 Pass123 返回 true', () => {
  expect(functions.isStrongPassword('Pass123')).toBe(true);
});
test('强密码 a_12 返回 true', () => {
  expect(functions.isStrongPassword('a_12')).toBe(true);
});
test('弱密码 1abc (数字开头) 返回 false', () => {
  expect(functions.isStrongPassword('1abc')).toBe(false);
});
test('弱密码 abc (太短) 返回 false', () => {
  expect(functions.isStrongPassword('abc')).toBe(false);
});

/**
 * 4. isDate 测试
 * 格式：XX / XX / YYYY
 */
test('合法日期 12/25/2026 返回 true', () => {
  expect(functions.isDate('12/25/2026')).toBe(true);
});
test('合法日期 1/1/2000 返回 true', () => {
  expect(functions.isDate('1/1/2000')).toBe(true);
});
test('不合法日期 2026/12/25 (格式反了) 返回 false', () => {
  expect(functions.isDate('2026/12/25')).toBe(false);
});
test('不合法日期 12-25-2026 (连字符错误) 返回 false', () => {
  expect(functions.isDate('12-25-2026')).toBe(false);
});

/**
 * 5. isHexColor 测试
 * 格式：#? + 3位或6位十六进制数
 */
test('合法色值 #FFFFFF 返回 true', () => {
  expect(functions.isHexColor('#FFFFFF')).toBe(true);
});
test('合法色值 #abc 返回 true', () => {
  expect(functions.isHexColor('#abc')).toBe(true);
});
test('不合法色值 #GGGGGG (超出十六进制范围) 返回 false', () => {
  expect(functions.isHexColor('#GGGGGG')).toBe(false);
});
test('不合法色值 1234 (位数不对) 返回 false', () => {
  expect(functions.isHexColor('1234')).toBe(false);
});