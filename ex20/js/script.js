const anhHoa = document.getElementById("anh-hoa");
const cacNut = document.querySelectorAll(".nut-chieu");

const cacHieuUng = {
  "nut-gray": { filter: "grayscale(1)" },
  "nut-xray": { filter: "grayscale(1) invert(1) contrast(1.2)" },
  "nut-invert": { filter: "invert(1)" },
  "nut-fliph": { transform: "scaleX(-1)" },
  "nut-flipv": { transform: "scaleY(-1)" },
  "nut-glow": { filter: "brightness(1.2) drop-shadow(0 0 14px rgba(255, 220, 120, 0.9))" },
  "nut-shadow": { boxShadow: "0 8px 18px rgba(0, 0, 0, 0.45)" },
  "nut-boldshadow": { boxShadow: "0 14px 34px rgba(0, 0, 0, 0.75)" },
  "nut-opshadow": { filter: "drop-shadow(8px 10px 8px rgba(0, 0, 0, 0.55))" },
  "nut-blur": { filter: "blur(6px)" },
  "nut-wave": { filter: "url(#song)" },
  "nut-mask": { mask: "radial-gradient(circle, black 55%, transparent 78%)" },
  "nut-alpha": { opacity: "0.4" }
};

function apDungHieuUng(nut) {
  anhHoa.style.filter = "";
  anhHoa.style.transform = "";
  anhHoa.style.boxShadow = "";
  anhHoa.style.opacity = "";
  anhHoa.style.mask = "";
  anhHoa.style.webkitMask = "";

  const hieuUng = cacHieuUng[nut.id];
  if (hieuUng.filter) anhHoa.style.filter = hieuUng.filter;
  if (hieuUng.transform) anhHoa.style.transform = hieuUng.transform;
  if (hieuUng.boxShadow) anhHoa.style.boxShadow = hieuUng.boxShadow;
  if (hieuUng.opacity) anhHoa.style.opacity = hieuUng.opacity;
  if (hieuUng.mask) {
    anhHoa.style.mask = hieuUng.mask;
    anhHoa.style.webkitMask = hieuUng.mask;
  }
}

cacNut.forEach(function (nut) {
  nut.addEventListener("click", function () {
    cacNut.forEach(function (nutKhac) {
      nutKhac.classList.remove("dang-bat");
    });
    nut.classList.add("dang-bat");
    apDungHieuUng(nut);
  });
});
