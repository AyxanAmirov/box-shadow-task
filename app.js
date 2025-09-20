const box = document.querySelector("#box");

//horizantal
const horizontalRange = document.querySelector("#horizontalRange");
const horizontalInput = document.querySelector("#horizontal");

horizontalRange.addEventListener("input", () => {
  horizontalInput.value = horizontalRange.value;
  updateBoxShadow();
});

//vertical
const verticalRange = document.querySelector("#verticalRange");
const verticalInput = document.querySelector("#vertical");

verticalRange.addEventListener("input", () => {
  verticalInput.value = verticalRange.value;
  updateBoxShadow();
});

//blur
const blurRange = document.querySelector("#blurRange");
const blurInput = document.querySelector("#blur");

blurRange.addEventListener("input", () => {
  blurInput.value = blurRange.value;
  updateBoxShadow();
});

// spread
const spreadRange = document.querySelector("#spreadRange");
const spreadInput = document.querySelector("#spread");

spreadRange.addEventListener("input", () => {
  spreadInput.value = spreadRange.value;
  updateBoxShadow();
});

// colorRange
const colorRange = document.querySelector("#colorRange");
colorRange.addEventListener("input", () => {
  colorRange.value;
  updateBoxShadow();
});
// border
const borderRange = document.querySelector("#borderRange");
const borderInput = document.querySelector("#border");

borderRange.addEventListener("input", () => {
  borderInput.value = borderRange.value;
  box.style.borderRadius = `${borderRange.value}%`;
  borderUi(borderRange.value);
});
function updateBoxShadow() {
  const horizontal = horizontalInput.value + "px";
  const vertical = verticalInput.value + "px";
  const blur = blurInput.value + "px";
  const spread = spreadInput.value + "px";
  const color = colorRange.value;
  const boxShadowValue = `${horizontal} ${vertical} ${blur} ${spread} ${color}`;
  box.style.boxShadow = boxShadowValue;
  codeUi(boxShadowValue);
  // console.log(verticalInput.value);
}

const colorRangeBox = document.querySelector("#colorRangeBox");
colorRangeBox.addEventListener("input", () => {
  box.style.backgroundColor = colorRangeBox.value;
  backColor(colorRangeBox.value);
});

const kod = document.querySelector("#kodFirst");

function codeUi(codelook) {
  kod.innerHTML = "";
  kod.innerHTML += `box-shadow:${codelook}`;
}

const border = document.querySelector(".border");

function borderUi(borderlook) {
  border.innerHTML = `border-radius:${borderlook}%`;
}

const back = document.querySelector("#back");

function backColor(color) {
  back.innerHTML = `${color}`;
}


//

//responce

const borderRes = document.querySelector("#boxRes");
const borderRadiusValue = document.querySelector("#resRadius");

//border
let borderRangeRes = document.querySelector("#borderRangeRes");
let borderInputRes = document.querySelector("#borderRes");

borderRangeRes.addEventListener("input", () => {
  borderInputRes.value = borderRangeRes.value;
  boxRes.style.borderRadius = `${borderRangeRes.value}%`;
  borderRadiusRes(borderRangeRes.value);
});

function borderRadiusRes(radius) {
  borderRadiusValue.innerHTML = `border-radius:${radius}%`;
}

//shadow color
let RangeColorRes = document.querySelector("#colorRangeRes");

RangeColorRes.addEventListener("input", () => {
  RangeColorRes;
  updateBoxShadowRes();
});

//horizantal
let horizontalRangeRes = document.querySelector("#horizontalRangeRes");
let horizantalResInput = document.querySelector("#horizontalRes");
horizontalRangeRes.addEventListener("input", () => {
  horizantalResInput.value = horizontalRangeRes.value;
  updateBoxShadowRes();
});

//vertical
let verticalRangeRes = document.querySelector("#verticalRangeRes");
let verticalResInput = document.querySelector("#verticalRes");
verticalRangeRes.addEventListener("input", () => {
  verticalResInput.value = verticalRangeRes.value;
  updateBoxShadowRes();
});

//blur
let blurRangeRes = document.querySelector("#blurRangeRes");
let blurResInput = document.querySelector("#blurRes");
blurRangeRes.addEventListener("input", () => {
  blurResInput.value = blurRangeRes.value;
  updateBoxShadowRes();
});

//spread
let spreadRangeRes = document.querySelector("#spreadRangeRes");
let spreadResInput = document.querySelector("#spreadRes");
spreadRangeRes.addEventListener("input", () => {
  spreadResInput.value = spreadRangeRes.value;
  updateBoxShadowRes();
});

function updateBoxShadowRes() {
  const horizontal = horizantalResInput.value + "px";
  const vertical = verticalResInput.value + "px";
  const blur = blurResInput.value + "px";
  const spread = spreadResInput.value + "px";
  const color = RangeColorRes.value;
  const boxShadowValue = `${horizontal} ${vertical} ${blur} ${spread} ${color}`;
  borderRes.style.boxShadow = boxShadowValue;
  resCodeUi(boxShadowValue);
}
const kodResponsive = document.querySelector("#kodRes")
function resCodeUi(data) {
  kodResponsive .innerHTML = "";
  kodResponsive .innerHTML += `box-shadow:${data}`;
}
const colorRespBox = document.querySelector("#colorRangeBoxRes");
colorRespBox.addEventListener("input", () => {
  borderRes.style.backgroundColor = colorRespBox.value;
  backColorRes(colorRespBox.value);
});

function backColorRes(data){
  document.querySelector("#backRes").innerHTML = `${data}`
}