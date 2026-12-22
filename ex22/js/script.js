const nutGat = document.getElementById("nut-gat");
const nhanCheDo = document.getElementById("nhan-che-do");

nutGat.addEventListener("change", function () {
  document.body.classList.toggle("toi", nutGat.checked);
  nhanCheDo.textContent = nutGat.checked ? "Chế độ Tối" : "Chế độ Sáng";
});