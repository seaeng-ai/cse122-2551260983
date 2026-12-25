const nutCongGat = document.querySelector(".cong-gat");
const dongTrangThai = document.getElementById("trang-thai");

nutCongGat.addEventListener("click", () => {
  const dangToi = document.body.classList.toggle("toi");
  nutCongGat.setAttribute("aria-pressed", dangToi ? "true" : "false");
  dongTrangThai.textContent = dangToi
    ? "Trạng thái hiện tại: Chế độ Tối"
    : "Trạng thái hiện tại: Chế độ Sáng";
});
