lucide.createIcons();
let button = document.getElementById(`btn`);
let hex1 = document.getElementById(`hex-code`);
let hex2 = document.getElementById(`hex-code2`);
let hex3 = document.getElementById(`hex-code3`);
let hex4 = document.getElementById(`hex-code4`);
let hex5 = document.getElementById(`hex-code5`);
let colour1 = document.getElementById(`colour1`);
let colour2 = document.getElementById(`colour2`);
let colour3 = document.getElementById(`colour3`);
let colour4 = document.getElementById(`colour4`);
let colour5 = document.getElementById(`colour5`);

const colorData = {};

function hslToHex(h, s, l) {
  s = s / 100;
  l = l / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (0 <= h && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (60 <= h && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (120 <= h && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (180 <= h && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (240 <= h && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (300 <= h && h < 360) {
    r = c;
    g = 0;
    b = x;
  }
  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);
  const toHex = (num) => {
    const hex = num.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function calculateLuminance(hex) {
  const r = parseInt(hex.substr(1, 2), 16) / 255;
  const g = parseInt(hex.substr(3, 2), 16) / 255;
  const b = parseInt(hex.substr(5, 2), 16) / 255;
  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function updateTextColor(element, bgColor, boxElement) {
  const luminance = calculateLuminance(bgColor);
  const textColor = luminance > 0.5 ? "#0f0f13" : "#f5f5f5";
  element.style.color = textColor;
  const copyIcon = boxElement.querySelector(".copy-icon");
  const copiedMessage = boxElement.querySelector(".copied-message");
  if (copyIcon) copyIcon.style.color = textColor;
  if (copiedMessage) copiedMessage.style.color = textColor;
}

function generateMonochromaticPalette() {
  const baseHue = Math.floor(Math.random() * 360);
  const saturation = 60 + Math.floor(Math.random() * 40);
  const lightnesses = [20, 35, 50, 65, 80];
  const colors = [];
  for (let i = 0; i < 5; i++) {
    const hex = hslToHex(baseHue, saturation, lightnesses[i]);
    const hsl = `hsl(${baseHue}, ${saturation}%, ${lightnesses[i]}%)`;
    colors.push({ hex, hsl });
  }
  return colors;
}

button.addEventListener("click", function () {
  const palette = generateMonochromaticPalette();
  colour1.style.backgroundColor = palette[0].hex;
  hex1.textContent = palette[0].hex;
  colorData["hex-code"] = palette[0];
  updateTextColor(hex1, palette[0].hex, colour1);
  colour2.style.backgroundColor = palette[1].hex;
  hex2.textContent = palette[1].hex;
  colorData["hex-code2"] = palette[1];
  updateTextColor(hex2, palette[1].hex, colour2);
  colour3.style.backgroundColor = palette[2].hex;
  hex3.textContent = palette[2].hex;
  colorData["hex-code3"] = palette[2];
  updateTextColor(hex3, palette[2].hex, colour3);
  colour4.style.backgroundColor = palette[3].hex;
  hex4.textContent = palette[3].hex;
  colorData["hex-code4"] = palette[3];
  updateTextColor(hex4, palette[3].hex, colour4);
  colour5.style.backgroundColor = palette[4].hex;
  hex5.textContent = palette[4].hex;
  colorData["hex-code5"] = palette[4];
  updateTextColor(hex5, palette[4].hex, colour5);
  lucide.createIcons();
});

document.querySelectorAll(".copy-icon").forEach((icon) => {
  icon.addEventListener("click", function () {
    const hexId = this.getAttribute("data-hex");
    const colorInfo = colorData[hexId];
    if (colorInfo) {
      const textToCopy = `${colorInfo.hex}\n${colorInfo.hsl}`;
      navigator.clipboard.writeText(textToCopy).then(() => {
        const copiedMessage =
          this.parentElement.querySelector(".copied-message");
        this.style.opacity = "0";
        copiedMessage.style.opacity = "1";
        setTimeout(() => {
          this.style.opacity = "";
          copiedMessage.style.opacity = "0";
        }, 1500);
      });
    }
  });
});
