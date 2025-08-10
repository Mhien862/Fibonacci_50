# Bài 2: Tính Số Fibonacci Thứ 50

## 🎯 Mục tiêu
Triển khai thuật toán tính số Fibonacci thứ 50 với hiệu suất cao, sử dụng Dynamic Programming và memoization để đạt thời gian thực thi dưới 1ms.

## 📁 Cấu trúc dự án
```
Fibonacci_50/
├── fibonacci.js    # Mã nguồn chính chứa thuật toán
└── README.md      # Tài liệu mô tả dự án
```

## 🚀 Cách chạy chương trình

```bash
node fibonacci.js
```

## 🧮 Thuật toán đã triển khai

### 1. Phương pháp Memoization (Recursive)
```javascript
function fibonacci(n) {
    if (n <= 0) return 0n;
    if (n === 1) return 1n;
    
    if (memoCache.has(n)) {
        return memoCache.get(n);
    }
    
    const result = fibonacci(n - 1) + fibonacci(n - 2);
    memoCache.set(n, result);
    return result;
}
```

**Đặc điểm:**
- Sử dụng Map để lưu trữ kết quả đã tính
- Tránh tính toán lại các giá trị đã biết
- Dễ hiểu và triển khai

### 2. Phương pháp Iterative (Optimal)
```javascript
function fibonacciIterative(n) {
    if (n <= 0) return 0n;
    if (n === 1) return 1n;
    
    let prev2 = 0n;
    let prev1 = 1n;
    let current;
    
    for (let i = 2; i <= n; i++) {
        current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    return current;
}
```

**Đặc điểm:**
- Chỉ sử dụng 3 biến để lưu trữ
- Không cần bộ nhớ bổ sung
- Hiệu suất cao nhất

## 📊 Phân tích độ phức tạp

### Phương pháp Memoization
- **Độ phức tạp thời gian:** O(n)
  - Mỗi giá trị F(i) chỉ được tính một lần
  - Tổng cộng có n phép tính
- **Độ phức tạp không gian:** O(n)
  - Cần lưu trữ n giá trị trong cache
  - Stack recursion cũng chiếm O(n) bộ nhớ

### Phương pháp Iterative
- **Độ phức tạp thời gian:** O(n)
  - Vòng lặp chạy n-1 lần
  - Mỗi lần lặp thực hiện phép cộng O(1)
- **Độ phức tạp không gian:** O(1)
  - Chỉ sử dụng 3 biến cố định
  - Tối ưu nhất về mặt bộ nhớ

## 🧪 Kết quả kiểm tra

### Giá trị Fibonacci chính xác
- **F(10) = 55**
- **F(20) = 6,765**
- **F(50) = 12,586,269,025**

### Kết quả hiệu suất (Trung bình 10 lần chạy)

| Phương pháp | F(10) | F(20) | F(50) | Đạt yêu cầu |
|-------------|-------|-------|-------|-------------|
| Memoization | 0.022ms | 0.002ms | 0.006ms | ✅ |
| Iterative | 0.022ms | 0.001ms | 0.001ms | ✅ |

### Phân tích chi tiết F(50)
- **Phương pháp tốt nhất:** Iterative (Optimal)
- **Thời gian thực thi trung bình:** 0.001067ms
- **Thời gian nhanh nhất:** 0.000917ms
- **Thời gian chậm nhất:** 0.002042ms
- **✅ Đáp ứng yêu cầu < 1ms**

## 🔍 So sánh các phương pháp

### Ưu điểm Memoization:
- Dễ hiểu và triển khai
- Có thể tái sử dụng kết quả cho nhiều truy vấn
- Phù hợp khi cần tính nhiều giá trị Fibonacci khác nhau

### Ưu điểm Iterative:
- Hiệu suất cao nhất
- Sử dụng bộ nhớ tối thiểu
- Không có nguy cơ stack overflow
- Phù hợp cho ứng dụng production

## 💡 Tối ưu hóa đã áp dụng

### 1. Sử dụng BigInt
```javascript
let prev2 = 0n; // Thay vì 0
let prev1 = 1n; // Thay vì 1
```
- Xử lý số lớn chính xác
- Tránh tràn số với các giá trị Fibonacci lớn

### 2. Performance Measurement
```javascript
const startTime = performance.now();
// ... tính toán ...
const endTime = performance.now();
```
- Đo thời gian chính xác đến microsecond
- Tính trung bình qua nhiều lần chạy để có kết quả tin cậy

### 3. Cache Management
```javascript
memoCache.clear(); // Xóa cache trước mỗi test
```
- Đảm bảo mỗi lần test là độc lập
- Đo đúng hiệu suất trong điều kiện thực tế

## 🎯 Kết luận

Dự án đã đạt được tất cả yêu cầu đề ra:
- ✅ Tính chính xác F(50) = 12,586,269,025
- ✅ Hiệu suất < 1ms (0.001067ms trung bình)
- ✅ Sử dụng Dynamic Programming với memoization
- ✅ Xử lý số lớn bằng BigInt
- ✅ Đo thời gian thực thi chi tiết

**Phương pháp Iterative** được khuyến nghị sử dụng trong production do hiệu suất vượt trội và sử dụng bộ nhớ tối thiểu.

## 👨‍💻 Tác giả
**Tran Hien** - 2024

## 📝 Ghi chú
- Code có thể chạy trực tiếp mà không cần cài đặt thêm package
- Chỉ cần Node.js để chạy
- Đã test trên môi trường macOS với Node.js
