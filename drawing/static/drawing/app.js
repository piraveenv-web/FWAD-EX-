const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const sizeSlider = document.getElementById("sizeSlider");
const sizeValue = document.getElementById("sizeValue");
let drawing = false, tool = "pen", lastPoint = null;
let history = [];

function resizeCanvas() {
  const old = document.createElement("canvas");
  old.width = canvas.width; old.height = canvas.height;
  old.getContext("2d").drawImage(canvas, 0, 0);
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, rect.width, rect.height);
  if (old.width && old.height) ctx.drawImage(old, 0, 0, old.width, old.height, 0, 0, rect.width, rect.height);
}
function saveState() {
  history.push(canvas.toDataURL());
  if (history.length > 30) history.shift();
}
function point(event) {
  const r = canvas.getBoundingClientRect();
  return {x: event.clientX-r.left, y: event.clientY-r.top};
}
function startDraw(event) {
  event.preventDefault(); saveState(); drawing = true;
  canvas.setPointerCapture(event.pointerId);
  lastPoint = point(event);
  ctx.beginPath(); ctx.arc(lastPoint.x,lastPoint.y,Math.max(1,Number(sizeSlider.value)/2),0,Math.PI*2);
  ctx.fillStyle = tool === "eraser" ? "#ffffff" : colorPicker.value; ctx.fill();
}
function draw(event) {
  if (!drawing) return;
  const p = point(event);
  ctx.beginPath(); ctx.moveTo(lastPoint.x,lastPoint.y); ctx.lineTo(p.x,p.y);
  ctx.lineWidth = Number(sizeSlider.value); ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = tool === "eraser" ? "#ffffff" : colorPicker.value; ctx.stroke();
  lastPoint = p;
}
function stopDraw() { drawing = false; lastPoint = null; }
canvas.addEventListener("pointerdown", startDraw);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDraw);
canvas.addEventListener("pointercancel", stopDraw);
canvas.addEventListener("pointerleave", stopDraw);

document.querySelectorAll(".tool").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tool").forEach(b => b.classList.remove("active"));
  btn.classList.add("active"); tool = btn.dataset.tool;
}));
sizeSlider.addEventListener("input", () => sizeValue.textContent = sizeSlider.value + " px");
document.getElementById("undoBtn").addEventListener("click", () => {
  const previous = history.pop(); if (!previous) return;
  const img = new Image(); img.onload = () => { ctx.clearRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0,canvas.clientWidth,canvas.clientHeight); }; img.src = previous;
});
document.getElementById("clearBtn").addEventListener("click", () => {
  if (confirm("Clear your drawing?")) { saveState(); ctx.fillStyle="#fff"; ctx.fillRect(0,0,canvas.clientWidth,canvas.clientHeight); }
});
document.getElementById("saveBtn").addEventListener("click", () => {
  const link = document.createElement("a"); link.download = "my-drawing.png"; link.href = canvas.toDataURL("image/png"); link.click();
});
window.addEventListener("load", resizeCanvas);
window.addEventListener("resize", resizeCanvas);
