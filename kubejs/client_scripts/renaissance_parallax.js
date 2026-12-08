const TRQ_PARALLAX = {
  '3B7469E2CA27647D': { key: 'thaumaturge', pw: 672, cw: 583, ch: 562, layers: [{ tex: 'renaissance:textures/quests/px/par_thaum_0.png', size: 256, f: 0.45, a: 2 }, { tex: 'renaissance:textures/quests/px/par_thaum_1.png', size: 192, f: 0.26, a: 5 }, { tex: 'renaissance:textures/quests/px/par_thaum_2.png', size: 224, f: 0.1, a: 9 }] },
  '5A99FB572DFFA756': { key: 'malum', pw: 736, cw: 644, ch: 295, layers: [{ tex: 'renaissance:textures/quests/px/par_malum_0.png', size: 256, f: 0.45, a: 2 }, { tex: 'renaissance:textures/quests/px/par_malum_1.png', size: 192, f: 0.26, a: 5 }, { tex: 'renaissance:textures/quests/px/par_malum_2.png', size: 224, f: 0.1, a: 9 }] },
}

const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $RenderSystem = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
const $ScreenRenderPre = Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre')

let trqParTex = {}
let trqParOff = false
let trqParMouse = { x: 0, y: 0 }

function trqParLoc(id) {
  if (!trqParTex[id]) trqParTex[id] = $ResourceLocation.parse(id)
  return trqParTex[id]
}

NativeEvents.onEvent($ScreenRenderPre, event => {
  if (trqParOff) return
  try {
    let wrapper = event.getScreen()
    if (!wrapper) return
    if (typeof wrapper.getGui !== 'function') return
    let gui = wrapper.getGui()
    if (!gui || !gui.questPanel) return
    let g = event.getGuiGraphics()
    let sw = wrapper.width, sh = wrapper.height
    g.fill(0, 0, sw, sh, -16777216)
    g.flush()
    let chapter = gui.getSelectedChapter().orElse(null)
    if (!chapter) return
    let cfg = TRQ_PARALLAX[chapter.getCodeString()]
    if (!cfg) return

    let panel = gui.questPanel
    let frame = null
    panel.getWidgets().forEach(w => { if (frame == null || w.width > frame.width) frame = w })
    if (frame == null || frame.width <= 0) return

    let fx = panel.getX() + frame.posX - Math.floor(panel.getScrollX())
    let fy = panel.getY() + frame.posY - Math.floor(panel.getScrollY())
    let s = frame.width / cfg.pw
    let cx = fx + frame.width / 2, cy = fy + frame.height / 2
    let x0 = Math.max(Math.round(cx - cfg.cw * s / 2), panel.getX()), y0 = Math.max(Math.round(cy - cfg.ch * s / 2), panel.getY())
    let x1 = Math.min(Math.round(cx + cfg.cw * s / 2), panel.getX() + panel.width), y1 = Math.min(Math.round(cy + cfg.ch * s / 2), panel.getY() + panel.height)
    if (x1 <= x0 || y1 <= y0) return

    let mx = Math.max(-1, Math.min(1, (event.getMouseX() - sw / 2) / (sw / 2)))
    let my = Math.max(-1, Math.min(1, (event.getMouseY() - sh / 2) / (sh / 2)))
    trqParMouse.x += (mx - trqParMouse.x) * 0.12
    trqParMouse.y += (my - trqParMouse.y) * 0.12
    let dx = cx - sw / 2, dy = cy - sh / 2

    g.enableScissor(x0, y0, x1, y1)
    $RenderSystem.setShaderColor(1, 1, 1, 1)
    $RenderSystem.disableDepthTest()
    $RenderSystem.enableBlend()
    $RenderSystem.defaultBlendFunc()
    cfg.layers.forEach(l => {
      let t = l.size * s
      let ox = cx - dx * l.f - trqParMouse.x * l.a * s
      let oy = cy - dy * l.f - trqParMouse.y * l.a * s
      let loc = trqParLoc(l.tex)
      for (let i = Math.floor((x0 - ox) / t); ox + i * t < x1; i++) {
        let ax = Math.round(ox + i * t), bx = Math.round(ox + (i + 1) * t)
        for (let j = Math.floor((y0 - oy) / t); oy + j * t < y1; j++) {
          let ay = Math.round(oy + j * t), by = Math.round(oy + (j + 1) * t)
          g.blit(loc, ax, ay, bx - ax, by - ay, 0, 0, l.size, l.size, l.size, l.size)
        }
      }
    })
    $RenderSystem.disableBlend()
    $RenderSystem.enableDepthTest()
    g.disableScissor()
  } catch (err) {
    trqParOff = true
    console.error('trq parallax disabled: ' + err)
  }
})
