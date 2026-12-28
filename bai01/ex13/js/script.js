function taoAnhSo(so) {
    const chuc = Math.floor(so / 10);
    const donVi = so % 10;
    return `<img src="images/0${chuc}.gif" alt="${chuc}">` +
           `<img src="images/0${donVi}.gif" alt="${donVi}">`;
}

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    const dauHaiCham = `<img src="images/haicham.gif" alt=":">`;
    const htmlDongHo =
        taoAnhSo(gio) + dauHaiCham +
        taoAnhSo(phut) + dauHaiCham +
        taoAnhSo(giay);

    document.getElementById("dong-ho").innerHTML = htmlDongHo;
    const loiChaoEl = document.getElementById("loi-chao");
    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều!";
    } else {
        loiChaoEl.textContent = "Chào buổi tối!";
    }
}

capNhat();
setInterval(capNhat, 1000);