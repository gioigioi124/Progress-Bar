// //cách 1
// //Lấy phần tử cha
// const btnGroup = document.querySelector(".btn-group");
// // lắng nghe sự kiện click trên phần tử cha
// btnGroup.addEventListener("click", function (e) {
//   // lấy mảng chứa tất cả nút active
//   const active = document.querySelectorAll(".active");
//   //lấy mảng chưa tất cả các step
//   const step = document.querySelectorAll(".step");
//   const progress = document.getElementById("progress");
//   // nếu click vào nút có id là next
//   if (e.target.id === "next") {
//     // thêm class active vào step tiếp theo
//     if (active.length < 4) {
//       step[active.length].classList.add("active");
//       // tăng độ dài của progress bar
//       progress.setAttribute("style", `width:${active.length * 33}%`);
//       // bỏ disabled ở nút prev
//       e.target.previousElementSibling.removeAttribute("disabled");
//       // nếu đã thêm đủ active thì disabled nút next
//       if (active.length === 3) {
//         e.target.setAttribute("disabled", "");
//       }
//     }
//   }
//   // nếu click vào nút có id là prev
//   if (e.target.id === "prev") {
//     if (active.length <= 4 && active.length > 1) {
//       step[active.length - 1].classList.remove("active");
//       progress.setAttribute("style", `width:${active.length * 33 - 66}%`);
//       e.target.nextElementSibling.removeAttribute("disabled");
//       if (active.length === 2) {
//         e.target.setAttribute("disabled", "");
//       }
//     }
//   }
// });

// //cách 2
// let btnNext = document.getElementById("next");
// let btnPrev = document.getElementById("prev");
// let progressBar = document.getElementById("progress");
// //lắng nghe sự kiện click trên next
// btnNext.addEventListener("click", function () {
//   // đếm class active trên trang
//   let active = document.querySelectorAll(".active");
//   //nếu chưa đủ 4 class active thì thêm class active vào phần tử ở vị trí index active.length
//   let step = document.querySelectorAll(".step");
//   if (active.length < 4) {
//     step[active.length].classList.add("active");
//     // bỏ disable nút Prev
//     btnPrev.removeAttribute("disabled");
//     //tăng độ dài progress bar
//     progressBar.setAttribute("style", `width:${active.length * 33}%`);
//     //nếu bằng 3 thì disable nút next
//     if (active.length === 3) {
//       btnNext.setAttribute("disabled", "");
//     }
//   }
// });
// btnPrev.addEventListener("click", function () {
//   // đếm class active trên trang
//   let active = document.querySelectorAll(".active");
//   //nếu chưa đủ 4 class active thì thêm class active vào phần tử ở vị trí index active.length
//   let step = document.querySelectorAll(".step");
//   if (active.length <= 4 && active.length > 1) {
//     step[active.length - 1].classList.remove("active");
//     // bỏ disable nút Prev
//     btnNext.removeAttribute("disabled");
//     //tăng độ dài progress bar
//     progressBar.setAttribute("style", `width:${active.length * 33 - 66}%`);
//     //nếu bằng 3 thì disable nút next
//     if (active.length === 2) {
//       btnPrev.setAttribute("disabled", "");
//     }
//   }
// });

// cách 3
const btnNext = document.getElementById("next");
const btnPrev = document.getElementById("prev");
const progress = document.getElementById("progress");
const steps = document.querySelectorAll(".step");
// gán giá trị cho bước đầu tiên
let currentActive = 1;
// lắng nghe sự kiện click
btnNext.addEventListener("click", () => {
  changeStep(1);
});
btnPrev.addEventListener("click", () => {
  changeStep(-1);
});
// gán giá trị cho bước tiếp theo và update màn hình
function changeStep(step) {
  currentActive += step;
  update();
}
function update() {
  steps.forEach((step, idx) => {
    if (idx < currentActive) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });
  btnNext.disabled = currentActive === steps.length;
  btnPrev.disabled = currentActive === 1;
  progress.style.width = ((currentActive - 1) / (steps.length - 1)) * 100 + "%";
}
