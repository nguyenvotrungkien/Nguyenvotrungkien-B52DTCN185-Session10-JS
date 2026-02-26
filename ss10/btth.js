// Ở các chương trước, ta phải dùng mảng 2 chiều `["Ten", 10, "FW"]` rất khó nhớ vị trí index (không biết số 0 là tên hay số 1 là tên).
// Ở chương này, ta sẽ nâng cấp hệ thống: Mỗi cầu thủ là một Đối tượng (Object) có các thuộc tính rõ ràng: id, name, goals, position.
// let squad = [
//     { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
//     { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
//     { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
//     { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
//     { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
// ]
// Xây dựng menu gồm các chức năng sau, mỗi chức năng sẽ tương ứng với một hàm trong chương trình:
// Chức năng 1: Danh sách đội bóng (Read)
// - Duyệt qua mảng `squad`.
// - In ra thông tin dạng đẹp: "Mã [id] - [name] ([position]): [goals] bàn".
// - Gợi ý: Dùng `forEach` và truy cập thuộc tính bằng dấu chấm (ví dụ `player.name`).
// Chức năng 2: Thêm cầu thủ mới (Create)
// - Nhập Tên, Bàn thắng, Vị trí.
// - Tạo một ID tự động (Gợi ý: ID mới = Độ dài mảng + 1, hoặc dùng `Date.now()`).
// - Tạo một đối tượng `newPlayer` chứa các thông tin trên.
// - `push` đối tượng này vào mảng `squad`.
// Chức năng 3: Tìm cầu thủ theo ID (Read/Find)
// - Yêu cầu người dùng nhập ID cầu thủ cần xem.
// - Dùng hàm `find()` để tìm đối tượng có `player.id` trùng với ID nhập vào.
// - Nếu thấy: In chi tiết thông tin object đó ra.
// - Nếu không: Báo "Không tìm thấy".
// Chức năng 4: Cập nhật thành tích (Update)
// - Yêu cầu nhập ID cầu thủ vừa ghi bàn.
// - Tìm cầu thủ đó trong mảng.
// - Nếu tìm thấy: Cộng thêm 1 vào thuộc tính `goals` của đối tượng đó.
// - In thông báo: "Đã cập nhật bàn thắng cho cầu thủ [Ten] thành [SoBanMoi]".
// Chức năng 5: Chuyển nhượng cầu thủ (Delete)
// - Yêu cầu nhập ID cầu thủ cần xóa khỏi đội.
// - Sử dụng `findIndex` để tìm vị trí.
// - Dùng `splice` để xóa object đó khỏi mảng.
// - Hoặc dùng `filter` để tạo ra mảng mới không chứa cầu thủ đó.
// Chức năng 0: Thoát chương trình
// Yêu cầu đầu ra:
// --- FOOTBALL MANAGER PRO ---
// 1. Xem đội hình
// 2. Thêm cầu thủ
// 3. Tìm kiếm (theo ID)
// 4. Cập nhật bàn thắng
// 5. Xóa cầu thủ (Chuyển nhượng)
// 0. Thoát
// Bạn chọn: 1
// => DANH SÁCH:
// Mã 1 - Nguyen Van A (FW): 10 bàn
// Mã 2 - Tran Van B (MF): 5 bàn
// ...
// Bạn chọn: 4
// Nhập ID cầu thủ vừa ghi bàn: 1
// => Đã cập nhật: Nguyen Van A hiện có 11 bàn thắng.
// Màn hình demo sản phẩm:

let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

let choice = "";
/**
 * Hàm hiển thị danh sách cầu thủ 
 * @param {*} squad mảng cầu thủ
 */ 

const renderPlayer = (squad) => {
    console.info("=======DANH SÁCH======:");
    squad.forEach((player) => {
    console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
    });
}
/**
 * Hàm them cầu thủ mới vào đội hình
 * @param {*} squad mảng cầu thủ
 * @param {*} player đối tượng cầu thủ mới
 */
const createPlayer = (squad, player) => {
    squad.push(player);
    console.log(`Đã thêm cầu thủ ${player.name} vào đội hình.`);
}
/**
 * hàm tìm kiếm cầu thủ theo ID
 * @param {*} squad mảng cầu thủ
 * @param {*} id id cầu thủ cần tìm
 * @returns đối tượng cầu thủ tìm được hoặc undefined nếu không tìm thấy
 */
const searchPlayer = (squad, id) => {
    const findplayer = squad.find((player) => player.id === id);
    return findplayer;
};
squad[1].goals = 10;

const updateGoals = (squad, id) => {
// tìm kiếm cầu thủ theo ID
const indexPlayer = squad.findIndex((player) => player.id === id);
if(indexPlayer !== -1) {
    const newGoals = prompt("Nhập số bàn thắng mới:");
    // cập nhật số bàn thắng mới cho cầu thủ tại vị trí indexPlayer
    squad[indexPlayer].goals = goals;

    console.log(`Đã cập nhật bàn thắng cho cầu thủ`);
}else {
    alert("Không tìm thấy cầu thủ có ID đó.");
}
// kiểm tra cầu thủ có tồn tại không
}

const deletePlayer = (squad, id) => {
    const indexPlayer = squad.findIndex((player) => player.id === id);
    if(indexPlayer !== -1){
        squad.splice(indexPlayer, 1);
        alert(`xoá cầu thủ khỏi mảng `)
    }else {
        alert(`không tìm thấy cầu thủ`)
    }
}
do {
  choice = +prompt(
    `--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát
`,
  );
  switch (choice) {
    case "1":
    renderPlayer(squad);
    break;
    case "2":
    // lấy thông tin từ người dùng
    const name = prompt("Nhập tên cầu thủ:");
    const goals = +prompt("Nhập số bàn thắng:");
    const position = prompt("Nhập vị trí (FW/MF/DF/GK):");
    const id = squad.length + 1;
    // validate dũ liệu
    // gom các dữ liệu từ người dùng thành một đối tượng 
    const newPlayer = {
        id,
        name,
        goals,
        position,
    }
    // gọi hàm mới
    createPlayer(squad, newPlayer);

    // hiển thị thông báo
    alert(`Đã thêm cầu thủ thành công`);
      break;
    case "3":
        const playerIdSearch = +prompt("Nhập ID cầu thủ cần tìm:");
        const resultSearch = searchPlayer(squad, playerIdSearch);
        if(resultSearch) {
            console.log(`Mã ${resultSearch.id} - ${resultSearch.name} (${resultSearch.position}): ${resultSearch.goals} bàn`);
        } else {
            alert("Không tìm thấy cầu thủ có ID đó.");
        }
      break;
    case "4":
        const playerIdUpdateGoals = +prompt("Nhập ID cầu thủ cần cập nhật bàn thắng:");
        updateGoals(squad, playerIdUpdateGoals);
      break;
    case "5":
      break;
    case "0":
      alert("Cảm ơn bạn đã sử dụng Football Manager Pro!");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng chọn lại.");
      break;
  }
} while (choice !== "0");