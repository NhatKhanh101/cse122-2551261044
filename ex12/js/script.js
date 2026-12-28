const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const hienThiNam = document.getElementById("hien-thi-nam");
const hienThiThang = document.getElementById("hien-thi-thang");
const hienThiNgay = document.getElementById("hien-thi-ngay");
const hienThiThu = document.getElementById("hien-thi-thu");
const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
  const gioHienTai = new Date().getHours();
  if (gioHienTai < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gioHienTai <= 17) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function dinhDangThu(nam, thang, ngay) {
  const dateObj = new Date(nam, thang - 1, ngay);
  const formatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const thuStr = formatter.format(dateObj);
  return thuStr.charAt(0).toUpperCase() + thuStr.slice(1);
}
/*.*/
function inLich(ngay, thang, nam) {
  const dateCheck = new Date(nam, thang - 1, ngay);
  if (
    dateCheck.getFullYear() !== nam ||
    dateCheck.getMonth() !== thang - 1 ||
    dateCheck.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  hienThiNam.textContent = nam;
  hienThiThang.textContent = `Tháng ${thang}`;
  hienThiNgay.textContent = ngay;
  hienThiThu.textContent = dinhDangThu(nam, thang, ngay);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);

  inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(24, 12, 2026);