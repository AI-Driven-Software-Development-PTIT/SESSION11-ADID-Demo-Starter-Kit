import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

test('Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày được chấp nhận (200, Đã hủy)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '10:01', '11:00');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'Đã hủy');
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã hủy');
});

test('Tiêu chí 1: hủy lịch chưa bắt đầu ở ngày sau được chấp nhận (200, Đã hủy)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-16', '09:00', '10:00');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'Đã hủy');
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã hủy');
});

test('Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '08:00', '09:00');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});

test('Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-14', '14:00', '15:00');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});

test('Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '09:30', '10:30');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});

test('Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt)', async (t) => {
  // Arrange
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-15', '10:00', '11:00');
  assert.equal(created.status, 201);

  // Act
  const res = await app.cancel(created.body.id);

  // Assert
  assert.equal(res.status, 409);
  const [saved] = await app.list();
  assert.equal(saved.status, 'Đã đặt');
});
