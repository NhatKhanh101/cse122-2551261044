const formThemViec = document.getElementById("form-them-viec");
const inputViec = document.getElementById("input-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const thongKeEl = document.getElementById("thong-ke");

let danhSachViec = [
  { id: 1, ten: "Hoàn thành bài tập Lập trình Web", done: false },
  { id: 2, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 3, ten: "Làm bài tập CSS Grid", done: false },
  { id: 4, ten: "Quay video OBS nộp bài", done: true }
];

function capNhatThongKe() {
  const soViecChuaXong = danhSachViec.filter((viec) => !viec.done).length;
  thongKeEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function renderDanhSach() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) li.classList.add("done");

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng hoặc ô kiểm để đổi trạng thái hoàn thành
    li.addEventListener("click", () => {
      viec.done = !viec.done;
      renderDanhSach();
    });

    // Bấm nút Xoá để xoá công việc (chặn nổi bọt lên li)
    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
      renderDanhSach();
    });

    li.append(oKiem, tenViec, nutXoa);
    danhSachEl.appendChild(li);
  });

  capNhatThongKe();
}

formThemViec.addEventListener("submit", (e) => {
  e.preventDefault();
  const tenMoi = inputViec.value.trim();
  if (!tenMoi) return;

  danhSachViec.push({
    id: Date.now(),
    ten: tenMoi,
    done: false
  });

  inputViec.value = "";
  inputViec.focus();
  renderDanhSach();
});

renderDanhSach();