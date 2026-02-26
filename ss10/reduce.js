const numbers = [1, 2, 3, 4, 5, 6];

let total = 0; //biến tích trữ
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}
console.log(total);

const result = numbers.reduce((previousValue, currentValue) => {
    return previousValue + currentValue;
}, 0);
// nếu reduce không truyền giá trị khởi tạo thì nó sẽ lấy phần tử đầu tiên 
// làm giá trị khởi tạo
console.log(result);