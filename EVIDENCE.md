# Bằng chứng thực hiện TDD: Quy tắc hủy lịch phòng

Người thực hiện: Trần Nguyễn Hữu Khánh
Repository: https://github.com/AI-Driven-Software-Development-PTIT/SESSION11-ADID-Demo-Starter-Kit
Nhánh: `master`

## Yêu cầu nghiệp vụ

Chỉ cho phép hủy lịch chưa bắt đầu.

1. Tiêu chí 1: Hủy lịch chưa bắt đầu thì được, trả về mã `200`, trạng thái lịch thành `"Đã hủy"`.
2. Tiêu chí 2: Hủy lịch đã qua thì bị từ chối, trả về mã `409`, trạng thái lịch giữ nguyên `"Đã đặt"`.
3. Tiêu chí 3: Hủy lịch bắt đầu đúng thời điểm hiện tại cũng bị từ chối, trả về mã `409`, trạng thái lịch giữ nguyên `"Đã đặt"`.

## Bảng đối chiếu tiêu chí và test

| Tiêu chí | Tên test | Tệp test | Kết quả sau khi hoàn tất |
| --- | --- | --- | --- |
| Mã nền | `đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên` | `tests/booking.test.js` | PASS |
| Mã nền | `hai lịch liền kề được nhận` | `tests/booking.test.js` | PASS |
| Tiêu chí 1 | `Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày được chấp nhận (200, Đã hủy)` | `tests/cancel.test.js` | PASS |
| Tiêu chí 1 | `Tiêu chí 1: hủy lịch chưa bắt đầu ở ngày sau được chấp nhận (200, Đã hủy)` | `tests/cancel.test.js` | PASS |
| Tiêu chí 2 | `Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt)` | `tests/cancel.test.js` | PASS |
| Tiêu chí 2 | `Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt)` | `tests/cancel.test.js` | PASS |
| Tiêu chí 2 | `Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt)` | `tests/cancel.test.js` | PASS |
| Tiêu chí 3 | `Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt)` | `tests/cancel.test.js` | PASS |

## Bước 1: RED (chỉ viết test, chưa sửa `src/`)

Tạo mới `tests/cancel.test.js` dùng `startApp` từ `tests/helper.js`. Các tệp trong `src/` chưa thay đổi.

Lệnh chạy:

```powershell
npm test
```

Mã thoát: `1` (4 pass, 4 fail đúng lý do `200 !== 409` ở các test của Tiêu chí 2 và Tiêu chí 3).

```text
> test
> node --test

✔ đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên (115.0514ms)
✔ hai lịch liền kề được nhận (33.1702ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày được chấp nhận (200, Đã hủy) (109.4717ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu ở ngày sau được chấp nhận (200, Đã hủy) (32.6935ms)
✖ Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt) (22.5679ms)
✖ Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt) (20.1284ms)
✖ Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt) (16.2423ms)
✖ Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt) (14.4215ms)
ℹ tests 8
ℹ suites 0
ℹ pass 4
ℹ fail 4
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 479.7692

✖ failing tests:

test at tests\cancel.test.js:37:1
✖ Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt) (22.5679ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  200 !== 409

test at tests\cancel.test.js:52:1
✖ Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt) (20.1284ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  200 !== 409

test at tests\cancel.test.js:67:1
✖ Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt) (16.2423ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  200 !== 409

test at tests\cancel.test.js:82:1
✖ Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt) (14.4215ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  200 !== 409
```

## Bước 2: GREEN (viết code tối thiểu trong `src/app.js`)

Thêm kiểm tra `` `${booking.date}T${booking.start}` <= now() `` vào nhánh `POST /bookings/:id/cancel` của `src/app.js` để trả về `409` khi lịch đã bắt đầu hoặc bắt đầu đúng lúc hiện tại. Không sửa các file test.

Lệnh chạy:

```powershell
npm test
```

Mã thoát: `0` (8 pass, 0 fail).

```text
> test
> node --test

✔ đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên (88.6715ms)
✔ hai lịch liền kề được nhận (33.4919ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày được chấp nhận (200, Đã hủy) (89.6241ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu ở ngày sau được chấp nhận (200, Đã hủy) (37.349ms)
✔ Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt) (24.3037ms)
✔ Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt) (16.0143ms)
✔ Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt) (16.6726ms)
✔ Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt) (14.589ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 408.1589
```

## Bước 3: REFACTOR (tách hàm kiểm tra rõ nghĩa)

Tách điều kiện "chưa bắt đầu" thành hàm `hasNotStarted(booking, currentTime)` trong `src/app.js`, giữ nguyên hành vi và không sửa file test:

```js
function hasNotStarted(booking, currentTime) {
  return `${booking.date}T${booking.start}` > currentTime;
}
```

Trong nhánh hủy lịch:

```js
if (!hasNotStarted(booking, now())) {
  return send(409, { error: 'Không thể hủy lịch đã bắt đầu' });
}
```

Lệnh chạy lại sau khi refactor:

```powershell
npm test
```

Mã thoát: `0` (8 pass, 0 fail).

```text
> test
> node --test

✔ đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên (88.6071ms)
✔ hai lịch liền kề được nhận (31.6946ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu trong cùng ngày được chấp nhận (200, Đã hủy) (91.2822ms)
✔ Tiêu chí 1: hủy lịch chưa bắt đầu ở ngày sau được chấp nhận (200, Đã hủy) (32.759ms)
✔ Tiêu chí 2: hủy lịch đã kết thúc trong cùng ngày bị từ chối (409, vẫn Đã đặt) (23.4151ms)
✔ Tiêu chí 2: hủy lịch ở ngày đã qua bị từ chối (409, vẫn Đã đặt) (16.1136ms)
✔ Tiêu chí 2: hủy lịch đã bắt đầu và đang diễn ra bị từ chối (409, vẫn Đã đặt) (15.5843ms)
✔ Tiêu chí 3: hủy lịch bắt đầu đúng lúc hiện tại bị từ chối (409, vẫn Đã đặt) (14.3081ms)
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 399.6084
```

## Lịch sử commit chính

- `ceecc50`: Dự án mẫu (mã nền ban đầu)
- `50fd539`: `test: thêm test quy tắc chỉ hủy lịch chưa bắt đầu` (`tests/cancel.test.js`)
- `209b304`: `feat: chỉ cho phép hủy lịch chưa bắt đầu` (`src/app.js`)
