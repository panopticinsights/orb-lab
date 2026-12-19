(() => {
  const stage = document.querySelector(".orbit-stage");
  const world = document.querySelector("#worldGroup");
  if (!stage || !world) return;

  const center = { x: 767.5, y: 292.75 };
  const initial = { x: 0, y: 0, zoom: 1.2 };
  let { x, y, zoom } = initial;
  let drag = null;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  function applyTransform() {
    const centeredX = x + (700 - center.x) * zoom;
    const centeredY = y + (420 - center.y) * zoom;
    world.setAttribute("transform", `translate(${centeredX} ${centeredY}) translate(700 420) scale(${zoom}) translate(-700 -420)`);
  }
  function setZoom(value) {
    zoom=clamp(value,.78,1.56);
    applyTransform();
  }
  function reset() {
    ({x,y,zoom}=initial);
    applyTransform();
  }
  stage.addEventListener("pointerdown", e => {
    if (drag || (e.pointerType==="mouse" && e.button!==0)) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:x,startY:y};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("dragging");
    stage.focus({preventScroll:true});
  });
  stage.addEventListener("pointermove", e => {
    if (!drag || drag.id!==e.pointerId) return;
    const bounds = stage.getBoundingClientRect();
    x=drag.startX+(e.clientX-drag.x)*1400/bounds.width;
    y=drag.startY+(e.clientY-drag.y)*840/bounds.height;
    applyTransform();
  });
  function endDrag(e) {
    if (!drag || drag.id!==e.pointerId) return;
    drag=null;
    stage.classList.remove("dragging");
  }
  for (const event of ["pointerup","pointercancel","lostpointercapture"]) stage.addEventListener(event,endDrag);
  stage.addEventListener("keydown", e => {
    switch(e.key) {
      case "ArrowLeft": x-=24; break;
      case "ArrowRight": x+=24; break;
      case "ArrowUp": y-=24; break;
      case "ArrowDown": y+=24; break;
      case "+": case "=": setZoom(zoom*1.12); e.preventDefault(); return;
      case "-": setZoom(zoom/1.12); e.preventDefault(); return;
      case "Home": reset(); e.preventDefault(); return;
      default: return;
    }
    e.preventDefault(); applyTransform();
  });
  document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>{
    if(button.dataset.view==="in") setZoom(zoom*1.12);
    if(button.dataset.view==="out") setZoom(zoom/1.12);
    if(button.dataset.view==="reset") reset();
  }));
  applyTransform();
})();
