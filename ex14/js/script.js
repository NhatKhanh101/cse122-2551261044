const danhSachKyQuan = [
  {
    id: 1,
    ten: "1. Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long với các đảo đá vôi"
  },
  {
    id: 2,
    ten: "2. Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg",
    alt: "Bên trong Hang Sơn Đoòng"
  },
  {
    id: 3,
    ten: "3. Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc ở Cao Bằng"
  },
  {
    id: 4,
    ten: "4. Fansipan",
    moTa: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
    anh: "images/4-fansipan.jpg",
    alt: "Đỉnh núi Fansipan"
  },
  {
    id: 5,
    ten: "5. Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg",
    alt: "Miền sông nước Đồng bằng sông Cửu Long"
  },
  {
    id: 6,
    ten: "6. Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg",
    alt: "Động Phong Nha"
  }
];

function hienThiKyQuan() {
  const luoi = document.getElementById("danh-sach-ky-quan");
  if (!luoi) return;

  luoi.innerHTML = danhSachKyQuan
    .map(
      (item) => `
      <article class="the">
        <img src="${item.anh}" alt="${item.alt}">
        <div class="the-noi-dung">
          <h2>${item.ten}</h2>
          <p>${item.moTa}</p>
        </div>
      </article>
    `
    )
    .join("");
}

hienThiKyQuan();