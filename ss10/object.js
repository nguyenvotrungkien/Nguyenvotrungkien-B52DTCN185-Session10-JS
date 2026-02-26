// 1. khai báo đối tượng
// const object_name = {
// key: value (key là tên thuộc tính, value là giá trị của thuộc tính)
// }
const user = {
    id: 1,
    userName: "Nguyễn Võ Trung Kiên",
    gender : "Nam",
    email : "nvtk@gmail.com"
};
// thao tác với đối tượng
// 2.1. thao tác lấy dữ liệu từ đối tượng
// cách 1: sử dụng dấu chấm
console.log(user.username);
console.log(user.email);

// cách 2: sử dụng dấu ngoặc vuông
console.log(user["userName"]);
console.log(user["email"]);

// đọc danh sách các key trong 1 đối tượng
for (const key in user) {
    // láy ra key
    console.log(key);
    // lấy ra giá trị của từng key
    console.log(user[key]);
}

// lấy ra danh sách các key của đối tượng là user (kết quả là một mảng các key)
console.log("danh sách các key", Object.keys(user));

// lấy ra danh sách các key của đối tượng là user (kết quả là một mảng các value)
console.log("danh sách các value", Object.values(user));

// lấy ra danh sach các cặp key-value của đối tượng là user (kết quả là một mảng các cặp key-value)
console.log("danh sách các cặp key-value", Object.entries(user));

// thao tác thêm key-value vào đối tượng
user.address = "Thanh Xuân, Hà Nội"; //thao tác thêm key-value vào đối tượng
console.log("user sau khi thêm address", user); //thao tác thêm key-value vào đối tượng

user.dateOfBirth = "11/11/2011";
console.log("user sau khi thêm dateOfBirth", user);

// thao tác cập nhật giá trị của một key trong đối tượng
user.userName = "Nguyễn Võ Nhật Minh";
console.log("user sau khi cập nhật userName", user);

// thao tác xoá một key-value trong đối tượng
delete user.gender;
console.log("user sau khi xoá gender", user);

// lưu ý (nếu key và value có cùng tên thì có thể viết tắt như sau)
const productName = "Cam"
const productid = 10;

// tạo ra 1 đối tượng product có 2 thuộc tính là productName và productId
const product = {
    productName,
    productid,
}
console.log(product);

// lấy ra tên của sản phẩm
console.log(product.productName);

// lấy ra id của sản phẩm
console.log(product.productId);

// ES6 sử dụng cú pháp destructuring để phân rã các key của object 
const {id, userName, email, gender} = user;
console.log(id);
console.log(userName);
console.log(email);
console.log(gender);
