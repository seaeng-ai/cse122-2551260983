const anhHoa = document.getElementById("anh-hoa");
const cacNut = document.querySelectorAll(".nut-chieu");

const cacHieuUng = {
  "nut-gray": { filter: "grayscale(1)" },
  "nut-xray": { filter: "invert(1) grayscale(1)" },
  "nut-invert": { filter: "invert(1)" },
  "nut-fliph": { transform: "scaleX(-1)" },
  "nut-flipv": { transform: "scaleY(-1)" },
  "nut-glow": { filter: "drop-shadow(0 0 14px #ffd700)" },
  "nut-shadow": { filter: "drop-shadow(4px 4px 6px rgba(0, 0, 0, 0.5))" },
  "nut-boldshadow": { filter: "drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.8))" },
  "nut-opshadow": { filter: "drop-shadow(12px 12px 16px rgba(0, 0, 0, 0.4))" },
  "nut-blur": { filter: "blur(3px)" },
  "nut-wave": { filter: "url(#song)", transform: "skewX(6deg)" },
  "nut-mask": { filter: "contrast(1.8) brightness(0.85)" },
  "nut-alpha": { opacity: "0.4" }
};

const apDungHieuUng = (nut) => {
  anhHoa.style.filter = "";
  anhHoa.style.transform = "";
  anhHoa.style.opacity = "";

  const hieuUng = cacHieuUng[nut.id];
  if (hieuUng.filter) anhHoa.style.filter = hieuUng.filter;
  if (hieuUng.transform) anhHoa.style.transform = hieuUng.transform;
  if (hieuUng.opacity) anhHoa.style.opacity = hieuUng.opacity;
};

cacNut.forEach((nut) => {
  nut.addEventListener("click", () => {
    cacNut.forEach((nutKhac) => nutKhac.classList.remove("dang-bat"));
    nut.classList.add("dang-bat");
    apDungHieuUng(nut);
  });
});

apDungHieuUng(document.getElementById("nut-gray"));
