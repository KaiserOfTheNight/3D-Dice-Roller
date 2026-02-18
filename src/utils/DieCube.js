/* ─────────────────────────────────────────
   DieCube factory (ported from vanilla JS)
───────────────────────────────────────── */
export function DieCube(el, config) {
  const DC = {};
  const diecube = el;
  const callback = config.cb || {};
  let restflat = config.rf || false;
  let rollTimer1 = 0;
  let rollTimer2 = 0;
  const rollxy = { x: 0, y: 0 };
  DC.lastRoll = 0;
  DC.chosenDie = 0;

  DC.getSize = () => {
    DC.size = window.getComputedStyle(diecube).getPropertyValue("--size");
    DC.sizeint = parseInt(DC.size);
    DC.sizesuffix = DC.size.substring(String(DC.sizeint).length);
    DC.perspective = DC.sizeint * 4 + DC.sizesuffix;
  };
  
  DC.setFlat = () => {
    if (typeof callback.getFlat === "function") restflat = callback.getFlat();
  };
  
  DC.goXY = (x, y) => {
    DC.resetDieCubeRotation();
    DC.rotateDieCube(x, y);
  };
  
  DC.show = (num = 0) => {
    DC.chosenDie = Number(num) > 0 ? Number(num) : 0;
    DC.stopRoll();
  };
  
  DC.roll = (num = 0) => {
    if (typeof callback.beforeRoll === "function") callback.beforeRoll();
    DC.chosenDie = Number(num) > 0 ? Number(num) : 0;
    clearInterval(rollTimer1);
    clearTimeout(rollTimer2);
    const rollTime = randRange(800, 1600);
    rollTimer1 = setInterval(() => DC.randrot(), 20);
    rollTimer2 = setTimeout(() => DC.stopRoll(), rollTime);
    if (typeof callback.showResult === "function") callback.showResult("Rolling...");
  };
  
  DC.randrot = () => {
    rollxy.x += randRange(45, 90);
    rollxy.y += randRange(45, 90);
    DC.rotateDieCube(rollxy.x, rollxy.y);
  };
  
  DC.stopRoll = () => {
    clearInterval(rollTimer1);
    clearTimeout(rollTimer2);
    const val = DC.chosenDie > 0 ? DC.chosenDie - 1 : randRange(0, 5);
    DC.lastRoll = val + 1;
    const xys = [[0, 0], [0, 270], [90, 0], [270, 0], [0, 90], [0, 180]];
    let rx = randRange(10, 12);
    let ry = randRange(10, 12);
    DC.getSize();
    if (DC.sizesuffix === "px") {
      const sizepc = Math.pow(140, 0.2) / Math.pow(DC.sizeint, 0.2);
      rx *= sizepc;
      ry *= sizepc;
    }
    rx = Math.floor(rx) % 2 === 0 ? rx : (1 + rx) * -1;
    ry = Math.floor(ry) % 2 === 0 ? ry : (1 + ry) * -1;
    DC.setFlat();
    if (restflat) rx = ry = 0;
    DC.goXY(xys[val][0] + rx, xys[val][1] + ry);
    if (typeof callback.showResult === "function") callback.showResult(DC.lastRoll);
    rollxy.x = 0;
    rollxy.y = 0;
  };
  
  DC.rotateDieCube = (x, y) => {
    x = Math.floor(x);
    y = Math.floor(y);
    diecube.style.transform = `perspective(${DC.perspective}) rotateY(${x}deg) rotateX(${y}deg) translateZ(0)`;
    DC.xy = { x, y };
  };
  
  DC.resetDieCubeRotation = () => {
    diecube.style.transform = `perspective(${DC.perspective})`;
  };

  function randRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  DC.getSize();
  return DC;
}