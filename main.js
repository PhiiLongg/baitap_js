// Helpers
const fmtVND = (n) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    n
  );
const val = (id) => {
  const v = document.getElementById(id).value.trim();
  return v === "" ? NaN : Number(v);
};

// Tab switching
const titleMap = {
  b1: "Tính tiền lương nhân viên",
  b2: "Tính giá trị trung bình",
  b3: "Quy đổi USD → VND",
  b4: "Diện tích & chu vi HCN",
  b5: "Tính tổng 2 ký số",
};
document.getElementById("nav").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-tab]");
  if (!btn) return;
  [...document.querySelectorAll("#nav button")].forEach((b) =>
    b.classList.remove("active")
  );
  btn.classList.add("active");
  document.getElementById("pane-title").textContent = titleMap[btn.dataset.tab];
  document.querySelectorAll(".tab").forEach((t) => (t.hidden = true));
  document.getElementById("tab-" + btn.dataset.tab).hidden = false;
});

// Bài 1
document.getElementById("btn_b1").addEventListener("click", () => {
  const rate = val("b1_rate"),
    days = val("b1_days"),
    out = document.getElementById("b1_result");
  if (![rate, days].every(Number.isFinite) || rate < 0 || days < 0) {
    out.textContent = "Nhập hợp lệ";
    return;
  }
  out.textContent = `Tổng lương: ${fmtVND(rate * days)}`;
});
// Bài 2
document.getElementById("btn_b2").addEventListener("click", () => {
  const ids = ["b2_n1", "b2_n2", "b2_n3", "b2_n4", "b2_n5"],
    nums = ids.map(val),
    out = document.getElementById("b2_result");
  if (nums.some((n) => !Number.isFinite(n))) {
    out.textContent = "Nhập đủ 5 số";
    return;
  }
  out.textContent =
    "Giá trị trung bình = " + nums.reduce((s, n) => s + n, 0) / 5;
});
// Bài 3
document.getElementById("btn_b3").addEventListener("click", () => {
  const rate = val("b3_rate"),
    usd = val("b3_usd"),
    out = document.getElementById("b3_result");
  if (![rate, usd].every(Number.isFinite) || rate < 0 || usd < 0) {
    out.textContent = "Nhập hợp lệ";
    return;
  }
  out.textContent = `${usd} USD = ${fmtVND(rate * usd)}`;
});
// Bài 4
document.getElementById("btn_b4").addEventListener("click", () => {
  const d = val("b4_d"),
    r = val("b4_r"),
    out = document.getElementById("b4_result");
  if (![d, r].every(Number.isFinite) || d <= 0 || r <= 0) {
    out.textContent = "Nhập hợp lệ";
    return;
  }
  out.textContent = `Diện tích = ${d * r}\nChu vi = ${(d + r) * 2}`;
});
// Bài 5
document.getElementById("btn_b5").addEventListener("click", () => {
  const nRaw = val("b5_num"),
    out = document.getElementById("b5_result");
  if (!Number.isInteger(nRaw) || Math.abs(nRaw) < 10 || Math.abs(nRaw) > 99) {
    out.textContent = "Nhập số 2 chữ số";
    return;
  }
  const n = Math.abs(nRaw),
    dv = n % 10,
    chuc = Math.floor(n / 10);
  out.textContent = `Số ${nRaw} → ${chuc}+${dv} = ${chuc + dv}`;
});
