/**
 * Thuật toán tính số Fibonacci thứ n sử dụng Dynamic Programming với memoization
 * Sử dụng BigInt để xử lý số lớn và tránh tràn số
 * 
 * @author Tran Hien
 * @date 2024
 */

// Bộ nhớ cache để lưu trữ các giá trị Fibonacci đã tính
const memoCache = new Map();

/**
 * Tính số Fibonacci thứ n sử dụng memoization
 * @param {number} n - Chỉ số Fibonacci cần tính
 * @returns {BigInt} - Số Fibonacci thứ n
 */
function fibonacci(n) {
    // Trường hợp cơ sở
    if (n <= 0) return 0n;
    if (n === 1) return 1n;
    
    // Kiểm tra trong cache trước
    if (memoCache.has(n)) {
        return memoCache.get(n);
    }
    
    // Tính toán và lưu vào cache
    const result = fibonacci(n - 1) + fibonacci(n - 2);
    memoCache.set(n, result);
    
    return result;
}

/**
 * Tính số Fibonacci sử dụng phương pháp iterative (tối ưu hơn về không gian)
 * @param {number} n - Chỉ số Fibonacci cần tính
 * @returns {BigInt} - Số Fibonacci thứ n
 */
function fibonacciIterative(n) {
    if (n <= 0) return 0n;
    if (n === 1) return 1n;
    
    let prev2 = 0n; // F(0)
    let prev1 = 1n; // F(1)
    let current;
    
    for (let i = 2; i <= n; i++) {
        current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return current;
}

/**
 * Đo thời gian thực thi của hàm Fibonacci
 * @param {number} n - Chỉ số Fibonacci cần tính
 * @param {Function} fibFunc - Hàm Fibonacci để test
 * @param {string} methodName - Tên phương pháp để hiển thị
 * @returns {Object} - Kết quả và thời gian thực thi
 */
function measureFibonacci(n, fibFunc, methodName) {
    const label = `${methodName} - F(${n})`;
    
    console.time(label);
    const result = fibFunc(n);
    console.timeEnd(label);
    
    return {
        value: result,
        method: methodName,
        n: n
    };
}

/**
 * Chạy test hiệu suất cho nhiều lần và tính thời gian trung bình
 * @param {number} n - Chỉ số Fibonacci cần tính
 * @param {Function} fibFunc - Hàm Fibonacci để test
 * @param {string} methodName - Tên phương pháp
 * @param {number} iterations - Số lần chạy test
 * @returns {Object} - Kết quả chi tiết với thời gian trung bình
 */
function performanceTest(n, fibFunc, methodName, iterations = 10) {
    console.log(`\n🧪 Đang test hiệu suất ${methodName} cho F(${n}) với ${iterations} lần chạy...`);
    
    const times = [];
    let result;
    
    for (let i = 0; i < iterations; i++) {
        // Clear cache cho mỗi lần test (nếu dùng memoization)
        if (methodName.includes('Memoization')) {
            memoCache.clear();
        }
        
        const startTime = performance.now();
        result = fibFunc(n);
        const endTime = performance.now();
        
        const executionTime = endTime - startTime;
        times.push(executionTime);
        
        console.log(`  Lần ${i + 1}: ${executionTime.toFixed(6)}ms`);
    }
    
    const averageTime = times.reduce((sum, time) => sum + time, 0) / iterations;
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    
    console.log(`\n📊 Kết quả thống kê cho ${methodName} - F(${n}):`);
    console.log(`   Giá trị: ${result.toString()}`);
    console.log(`   Thời gian trung bình: ${averageTime.toFixed(6)}ms`);
    console.log(`   Thời gian nhanh nhất: ${minTime.toFixed(6)}ms`);
    console.log(`   Thời gian chậm nhất: ${maxTime.toFixed(6)}ms`);
    console.log(`   ✅ Đạt yêu cầu < 1ms: ${averageTime < 1 ? 'CÓ' : 'KHÔNG'}`);
    
    return {
        value: result,
        averageTime,
        minTime,
        maxTime,
        times,
        method: methodName,
        n: n,
        meetsRequirement: averageTime < 1
    };
}

// ==================== MAIN EXECUTION ====================

console.log('🚀 BÀI 2: TÍNH SỐ FIBONACCI THỨ 50');
console.log('=====================================\n');

// Test các giá trị yêu cầu: n = 10, 20, 50
const testValues = [10, 20, 50];
const results = [];

// Test cả hai phương pháp
const methods = [
    { func: fibonacci, name: 'Memoization (Recursive)' },
    { func: fibonacciIterative, name: 'Iterative (Optimal)' }
];

for (const testN of testValues) {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`🔢 TESTING F(${testN})`);
    console.log(`${'='.repeat(50)}`);
    
    for (const method of methods) {
        const result = performanceTest(testN, method.func, method.name, 10);
        results.push(result);
    }
}

// Hiển thị tóm tắt kết quả
console.log(`\n${'='.repeat(60)}`);
console.log('📋 TÓM TẮT KẾT QUẢ');
console.log(`${'='.repeat(60)}`);

console.log('\n🎯 Kết quả Fibonacci:');
for (const testN of testValues) {
    const fibValue = fibonacciIterative(testN);
    console.log(`   F(${testN}) = ${fibValue.toString()}`);
}

console.log('\n⚡ Hiệu suất (Thời gian trung bình):');
const groupedResults = {};
testValues.forEach(n => {
    groupedResults[n] = results.filter(r => r.n === n);
});

for (const [n, methodResults] of Object.entries(groupedResults)) {
    console.log(`\n   F(${n}):`);
    methodResults.forEach(result => {
        const status = result.meetsRequirement ? '✅' : '❌';
        console.log(`     ${result.method}: ${result.averageTime.toFixed(6)}ms ${status}`);
    });
}

// Kiểm tra yêu cầu hiệu suất
const f50Results = results.filter(r => r.n === 50);
const bestF50 = f50Results.reduce((best, current) => 
    current.averageTime < best.averageTime ? current : best
);

console.log(`\n🏆 KẾT LUẬN:`);
console.log(`   Phương pháp tốt nhất cho F(50): ${bestF50.method}`);
console.log(`   Thời gian thực thi: ${bestF50.averageTime.toFixed(6)}ms`);
console.log(`   Đáp ứng yêu cầu < 1ms: ${bestF50.meetsRequirement ? '✅ CÓ' : '❌ KHÔNG'}`);
console.log(`   Giá trị F(50): ${bestF50.value.toString()}`);

// Export các hàm để có thể sử dụng ở nơi khác
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        fibonacci,
        fibonacciIterative,
        measureFibonacci,
        performanceTest
    };
}
