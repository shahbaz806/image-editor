let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: { value: 100, min: 0, max: 200, unit: "%" },
  exposure: { value: 100, min: 0, max: 200, unit: "%" },
  saturation: { value: 100, min: 0, max: 100, unit: "%" },
  hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
  blur: { value: 0, min: 0, max: 20, unit: "px" },
  grayscale: { value: 0, min: 0, max: 20, unit: "%" },
  sepia: { value: 0, min: 0, max: 100, unit: "%" },
  opacity: { value: 100, min: 0, max: 100, unit: "%" },
  invert: { value: 0, min: 0, max: 100, unit: "%" },
};

const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const resetBtn = document.querySelector("#reset");
const downloadBtn = document.querySelector(".btn");
let file = null;
let image = null;

const filterContainer = document.querySelector(".filters");
function createFilterElements(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.unit = unit;
  input.id = name;

  const p = document.createElement("P");
  p.innerText = name;
  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (event) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}

function createFilters() {
  Object.keys(filters).forEach((key) => {
    const filterElement = createFilterElements(
      key,
      filters[key].unit,
      filters[key].value,
      filters[key].min,
      filters[key].max
    );
    filterContainer.appendChild(filterElement);
  });
}
createFilters()
imgInput.addEventListener("change", (e) => {
  file = e.target.files[0];
  const imagePlaceHolder = document.querySelector(".placeholder");
  imageCanvas.style.display = "block";
  imagePlaceHolder.style.display = "none";
  const img = new Image();
  img.src = URL.createObjectURL(file);
  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
  canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})`;
  canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click", () => {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    contrast: { value: 100, min: 0, max: 200, unit: "%" },
    exposure: { value: 100, min: 0, max: 200, unit: "%" },
    saturation: { value: 100, min: 0, max: 100, unit: "%" },
    hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
    blur: { value: 0, min: 0, max: 20, unit: "px" },
    grayscale: { value: 0, min: 0, max: 20, unit: "%" },
    sepia: { value: 0, min: 0, max: 100, unit: "%" },
    opacity: { value: 100, min: 0, max: 100, unit: "%" },
    invert: { value: 0, min: 0, max: 100, unit: "%" },
  };
  applyFilters()
  filterContainer.innerHTML = ""
  createFilters()
});

downloadBtn.addEventListener("click",()=>{
  const link = document.createElement("a")
  link.download = "edited-img-.png"
  link.href = imageCanvas.toDataURL()
  link.click()
})