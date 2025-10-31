// ======= DỮ LIỆU MẪU =======
const dsMonCoSan = [
  {
    ma: "CS101",
    ten: "Cơ sở dữ liệu",
    tinChi: 3,
    gv: "Nguyễn Văn A",
    tg: "Thứ 2 - Tiết 1-3",
    phong: "P201",
  },
  {
    ma: "XH001",
    ten: "Chủ nghĩa KHXH",
    tinChi: 2,
    gv: "Trần Thị B",
    tg: "Thứ 3 - Tiết 4-6",
    phong: "P105",
  },
  {
    ma: "LT001",
    ten: "Nhập môn lập trình",
    tinChi: 3,
    gv: "Lê Văn C",
    tg: "Thứ 4 - Tiết 7-9",
    phong: "P305",
  },
  {
    ma: "TA001",
    ten: "Tiếng Anh tổng quát",
    tinChi: 3,
    gv: "Phạm Thị D",
    tg: "Thứ 5 - Tiết 1-3",
    phong: "P402",
  },
];

// ======= HIỂN THỊ THÔNG TIN SV =======
function luuThongTin() {
  const sv = {
    hoTen: document.getElementById("hoTen").value,
    maSV: document.getElementById("maSV").value,
    lop: document.getElementById("lop").value,
    nganh: document.getElementById("nganh").value,
    diaChi: document.getElementById("diaChi").value,
  };
  localStorage.setItem("sinhVien", JSON.stringify(sv));
  alert("✅ Đã lưu thông tin sinh viên!");
  hienThiThongTinSV();
}

function hienThiThongTinSV() {
  const data = localStorage.getItem("sinhVien");
  if (data && document.getElementById("thongTinSV")) {
    const sv = JSON.parse(data);
    document.getElementById(
      "thongTinSV"
    ).innerHTML = `<p><b>${sv.hoTen}</b> (${sv.maSV}) - Lớp: ${sv.lop}, Ngành: ${sv.nganh}, Địa chỉ: ${sv.diaChi}</p>`;
  }
}

// ======= ĐĂNG KÝ MÔN HỌC =======
function hienThiDanhSachMon() {
  const tbody = document.getElementById("dsMonHoc");
  tbody.innerHTML = "";
  dsMonCoSan.forEach((mon, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="checkbox"></td>
      <td contenteditable="true">${mon.ma}</td>
      <td contenteditable="true">${mon.ten}</td>
      <td contenteditable="true">${mon.tinChi}</td>
      <td contenteditable="true">${mon.gv}</td>
      <td contenteditable="true">${mon.tg}</td>
      <td contenteditable="true">${mon.phong}</td>
      <td><button onclick="xoaMon(this)">❌ Xóa</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function themMon() {
  const tbody = document.getElementById("dsMonHoc");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="checkbox"></td>
    <td contenteditable="true">Mới</td>
    <td contenteditable="true">Tên môn mới</td>
    <td contenteditable="true">3</td>
    <td contenteditable="true">GV mới</td>
    <td contenteditable="true">Thứ ...</td>
    <td contenteditable="true">Phòng ...</td>
    <td><button onclick="xoaMon(this)">❌ Xóa</button></td>
  `;
  tbody.appendChild(tr);
}

function xoaMon(btn) {
  btn.closest("tr").remove();
}

function xacNhan() {
  const rows = document.querySelectorAll("#dsMonHoc tr");
  const dsMon = [];
  rows.forEach((row) => {
    const cb = row.querySelector("input[type=checkbox]");
    if (cb && cb.checked) {
      const cells = row.querySelectorAll("td");
      dsMon.push({
        ma: cells[1].innerText,
        ten: cells[2].innerText,
        tinChi: cells[3].innerText,
        gv: cells[4].innerText,
        tg: cells[5].innerText,
        phong: cells[6].innerText,
      });
    }
  });
  localStorage.setItem("dangKyMon", JSON.stringify(dsMon));
  alert("✅ Đã lưu đăng ký môn học!");
}

// ======= HIỂN THỊ & CHỈNH SỬA THỜI KHÓA BIỂU =======
function hienThiThoiKhoaBieu() {
  hienThiThongTinSV();
  const data = localStorage.getItem("dangKyMon");
  const tbody = document.getElementById("dsMon");
  tbody.innerHTML = "";

  if (!data) return;
  const dsMon = JSON.parse(data);
  dsMon.forEach((mon, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td contenteditable="true">${mon.ma}</td>
      <td contenteditable="true">${mon.ten}</td>
      <td contenteditable="true">${mon.tinChi}</td>
      <td contenteditable="true">${mon.gv}</td>
      <td contenteditable="true">${mon.tg}</td>
      <td contenteditable="true">${mon.phong}</td>
      <td>
        <button onclick="xoaMonTKB(${i})">❌</button>
      </td>`;
    tbody.appendChild(tr);
  });

  // Thêm nút lưu thay đổi
  const btnSave = document.createElement("button");
  btnSave.textContent = "💾 Lưu thay đổi";
  btnSave.onclick = luuThayDoiTKB;
  tbody.parentElement.appendChild(btnSave);
}

function xoaMonTKB(i) {
  const ds = JSON.parse(localStorage.getItem("dangKyMon")) || [];
  ds.splice(i, 1);
  localStorage.setItem("dangKyMon", JSON.stringify(ds));
  hienThiThoiKhoaBieu();
}

function luuThayDoiTKB() {
  const rows = document.querySelectorAll("#dsMon tr");
  const dsMoi = [];
  rows.forEach((r) => {
    const c = r.querySelectorAll("td");
    dsMoi.push({
      ma: c[0].innerText,
      ten: c[1].innerText,
      tinChi: c[2].innerText,
      gv: c[3].innerText,
      tg: c[4].innerText,
      phong: c[5].innerText,
    });
  });
  localStorage.setItem("dangKyMon", JSON.stringify(dsMoi));
  alert("💾 Đã lưu thay đổi thời khóa biểu!");
}
