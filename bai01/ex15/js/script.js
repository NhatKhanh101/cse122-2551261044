const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const luoiPhim = document.querySelector(".luoi-phim");

let bieuThuc = "";
let daTinhXong = false;

function capNhatManHinh(giaTriKetQua = "0") {
  phepTinhEl.textContent = bieuThuc;
  ketQuaEl.textContent = giaTriKetQua;
}

function chuanHoaBieuThuc(chuoi) {
  return chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/(\d+(\.\d+)?)%/g, "($1/100)");
}

function tinhToanAnToan(chuoi) {
  const bieuThucJS = chuanHoaBieuThuc(chuoi);
  // Chỉ cho phép các ký tự toán học an toàn
  if (!/^[0-9+\-*/().\s]+$/.test(bieuThucJS)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  const ketQua = Function(`"use strict"; return (${bieuThucJS});`)();
  if (typeof ketQua !== "number" || !isFinite(ketQua)) {
    throw new Error("Lỗi chia 0");
  }
  return Number(ketQua.toPrecision(12));
}

function xuLyNutBam(value, action) {
  if (action === "clear") {
    bieuThuc = "";
    daTinhXong = false;
    capNhatManHinh("0");
    return;
  }

  if (action === "equals") {
    if (!bieuThuc) return;
    try {
      const kq = tinhToanAnToan(bieuThuc);
      phepTinhEl.textContent = `${bieuThuc} =`;
      ketQuaEl.textContent = String(kq);
      bieuThuc = String(kq);
      daTinhXong = true;
    } catch (err) {
      ketQuaEl.textContent = err.message === "Lỗi chia 0" ? "Lỗi chia 0" : "Lỗi";
      daTinhXong = true;
    }
    return;
  }

  if (value !== undefined) {
    if (daTinhXong && /[0-9.(]/.test(value)) {
      bieuThuc = "";
    }
    daTinhXong = false;
    bieuThuc += value;
    capNhatManHinh(bieuThuc || "0");
  }
}

luoiPhim.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  xuLyNutBam(btn.dataset.value, btn.dataset.action);
});

// Hỗ trợ bàn phím
document.addEventListener("keydown", (e) => {
  if (/^[0-9.()+\-%]$/.test(e.key)) {
    xuLyNutBam(e.key);
  } else if (e.key === "*") {
    xuLyNutBam("×");
  } else if (e.key === "/") {
    e.preventDefault();
    xuLyNutBam("÷");
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    xuLyNutBam(undefined, "equals");
  } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
    xuLyNutBam(undefined, "clear");
  } else if (e.key === "Backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(bieuThuc || "0");
  }
});

capNhatManHinh("0");