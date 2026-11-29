"use strict";

const scrub = document.querySelector("#scrub");
const marker = document.querySelector("#marker");

function draw() {
  const time = Number(scrub.value);
  const shot = Math.floor(time / 2);
  window.novaSignal(shot, time - shot * 2);
  marker.textContent = time.toFixed(2) + " s";
}

scrub.addEventListener("input", draw);
draw();
