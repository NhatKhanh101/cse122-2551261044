const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const buttons = document.querySelectorAll(".luoi-phim button");

let bieuThuc = "";

function tinhToanAnToan(chuoi) {
    const chuanHoa = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/%/g, "/100");

    if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
        return "Lỗi";
    }

    try {
        const ketQua = Function('"use strict"; return (' + chuanHoa + ')')();
        if (typeof ketQua !== "number" || !isFinite(ketQua)) {
            return "Lỗi";
        }
        // Làm tròn gọn nếu có sai số dấu phẩy động
        return Number(ketQua.toFixed(10)).toString();
    } catch {
        return "Lỗi";
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "C") {
            bieuThuc = "";
            phepTinhEl.textContent = "0";
            ketQuaEl.textContent = "0";
            return;
        }

        if (value === "=") {
            if (!bieuThuc) return;
            const kq = tinhToanAnToan(bieuThuc);
            ketQuaEl.textContent = kq;
            if (kq !== "Lỗi") {
                bieuThuc = kq;
            }
            return;
        }

        bieuThuc += value;
        phepTinhEl.textContent = bieuThuc;
    });
});