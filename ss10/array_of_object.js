// tạo mảng chứa danh sách các sản phẩm
const products = [
{
    id: 1,
    name: "ai phôn mười bốn",
    price: 20000000,
},
{
    id: 2,
    name: "ai phôn mười lăm",
    price: 200000000,
},
{
    id: 3,
    name: "ai phôn mười sáu",
    price: 2000000000,
},
];
var x = 1000;
x = x.toLocaleString('vi', {style : 'currency', currency : 'VND'});
console.log(x);

/**
 * Hàm định dạng giá tiền theo kiểu tiền tệ Việt Nam
 * @param {*} price giá tiền cần định dạng
 * @returns giá tiền đã được định dạng theo kiểu tiền tệ Việt Nam. ví dụ 10.000 VND
 */
const formatCurrency = (price) => {
    return price.toLocaleString('vi', {style : 'currency', currency : 'VND'});
}

// 1. thao tác duyệt danh sách sản phẩm
products.forEach((product) => {
    console.log(product);
    //  Id: 1, Name: ai phôn mười bốn, Price: 20000000
    //  Id: 2, Name: ai phôn mười lăm, Price: 200000000
    //  Id: 3, Name: ai phôn mười sáu, Price: 2000000000
    console.log(`Id: ${product.id}, Name: ${product.name}, Price: ${formatCurrency(product.price)}`);
});

// 2. thao tác thêm phần tử vào mảng đối tượng products
const newProduct = {
    id: 4,
    name: "ai phôn mười bảy",
    price: 20000000000,
}
products.unshift(newProduct);
console.log("Mảng sau khi thêm sản phẩm mới:", products);

// 3. thao tác cập nhật phần tử trong mảng đối tượng products
// cập nhật phần tử đầu tiên trong mảng

products[0].price = 1500000000;
console.log("Mảng sau khi cập nhật giá sản phẩm đầu tiên:", products);

// 4. thao tác xoá phần tử trong mảng đối tượng products
// 1 cách xoá phần tử trong mảng là sử dụng phương thức splice() của mảng
// 2 cách xoá phần tử trong mảng là sử dụng phương thức filter() của mảng

// cách 1: sử dụng phương thức splice() của mảng
products.splice(0, 1);
console.log("Mảng sau khi xoá phần tử đầu tiên:", products);

// cách 2: sử dụng phương thức filter() của mảng
const filteredProducts = products.filter((product) => {
    return product.id !== 2; //xoá phần tử có id là 2
});
console.log("Mảng sau khi xoá phần tử có id là 2:", filteredProducts);

// 5. thao tác sắp xếp phần tử theo giá
//tăng dần
const sortedProducts = products.sort((a, b) => a.price - b.price);
console.log("Mảng sau khi sắp xếp theo giá tăng dần:", sortedProducts);

//giảm dần
const sortedProducts2 = products.sort((a, b) => b.price - a.price);
console.log("Mảng sau khi sắp xếp theo giá giảm dần:", sortedProducts2);

const keyWord = "mười sáu";

//6. thao tác tìm kiếm phần tử trong mảng đối tượng products
const productFiltereds = sortedProducts.filter((product) => {
    return product.name.toLowerCase().includes(keyWord.toLowerCase());
});
console.log("Mảng sau khi tìm kiếm theo từ khóa:", productFiltereds);