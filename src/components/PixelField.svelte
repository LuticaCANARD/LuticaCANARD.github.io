<script lang="ts">
  import { onMount } from 'svelte'

  let { dark }: { dark: boolean } = $props()

  let canvas: HTMLCanvasElement
  let darkFlag = 1
  let triggerRender: (() => void) | null = null

  $effect(() => {
    darkFlag = dark ? 1 : 0
    triggerRender?.()
  })

  const VERTEX_SHADER = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `

  const FRAGMENT_SHADER = `
    precision highp float;

    uniform vec2 u_res;
    uniform vec2 u_pointer;
    uniform vec2 u_vel;
    uniform vec2 u_oppDir;
    uniform vec2 u_clickPos;
    uniform vec2 u_clickDir;
    uniform float u_clickAge;
    uniform float u_clickPower;
    uniform float u_time;
    uniform float u_dark;
    uniform float u_active;
    uniform float u_dpr;

    float hash21(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.53);
      return fract(p.x * p.y);
    }

    float hexDist(vec2 p) {
      p = abs(p);
      float c = dot(p, vec2(0.5, 0.866025404));
      return max(c, p.x);
    }

    vec4 hexCoords(vec2 uv) {
      vec2 r = vec2(1.0, 1.732050808);
      vec2 h = r * 0.5;
      vec2 a = mod(uv, r) - h;
      vec2 b = mod(uv - h, r) - h;
      vec2 gv = dot(a, a) < dot(b, b) ? a : b;
      vec2 id = uv - gv;
      return vec4(gv.x, gv.y, id.x, id.y);
    }

    vec2 toAxial(vec2 center) {
      float r = floor(center.y * 1.154700538 + 0.5);
      float q = floor(center.x - 0.5 * r + 0.5);
      return vec2(q, r);
    }

    vec2 axialToCenter(vec2 qr) {
      return vec2(qr.x + 0.5 * qr.y, qr.y * 0.866025404);
    }

    void evalHexTile(
      vec2 uv,
      vec2 axial,
      vec2 pAxial,
      float s,
      float aa,
      float baseRadius,
      float velStrength,
      float speed,
      float pulseMax,
      float pulseDist,
      inout float bestAlpha,
      inout float bestEnergy
    ) {
      vec2 center = axialToCenter(axial);
      vec2 gv = uv - center;
      vec2 hexCenter = center * s;

      vec2 toHex = hexCenter - u_pointer;
      float dist = length(toHex);

      // Anisotropic light envelope scaled by pointer direction & velocity vector
      float alongPtr = dot(toHex, u_oppDir);
      float perpPtr = length(toHex - u_oppDir * alongPtr);
      float alongRadius = alongPtr >= 0.0
        ? baseRadius * (1.16 + 0.58 * velStrength)
        : baseRadius * (0.70 - 0.16 * velStrength);
      float perpRadius = baseRadius * (0.94 - 0.14 * velStrength);
      float anisoDist = length(vec2(alongPtr / alongRadius, perpPtr / perpRadius));
      float prox = exp(-(anisoDist * anisoDist) / 0.52);

      float wavePhase = dist / (17.0 * u_dpr) - u_time * 3.2;
      float wave = 0.5 + 0.5 * sin(wavePhase);

      float pulseFade = 1.0 - smoothstep(baseRadius * 0.72, pulseMax, dist);
      float ring = exp(-pow((dist - pulseDist) / (20.0 * u_dpr), 2.0)) * 0.42 * pulseFade;

      float seed = hash21(axial);
      float tick = floor(u_time * (2.6 + seed * 3.8));
      float flicker = step(0.87, hash21(axial + vec2(tick * 0.19, tick * 0.37)));

      float onQ = 1.0 - step(0.5, abs(axial.x - pAxial.x));
      float onR = 1.0 - step(0.5, abs(axial.y - pAxial.y));
      float onS = 1.0 - step(0.5, abs((axial.x + axial.y) - (pAxial.x + pAxial.y)));
      float onAxis = max(onQ, max(onR, onS));
      float axisFade = exp(-dist / (225.0 * u_dpr)) * onAxis * u_active;

      float clickSurge = 0.0;
      if (u_clickAge >= 0.0 && u_clickAge < 0.95) {
        vec2 fromClick = hexCenter - u_clickPos;
        float along = dot(fromClick, u_clickDir);
        float perp = length(fromClick - u_clickDir * along);
        float reachScale = 0.72 + 0.65 * u_clickPower;
        float waveCenter = u_clickAge * 330.0 * reachScale * u_dpr;
        float alongMask = smoothstep(-22.0 * u_dpr, 18.0 * u_dpr, along);
        float coneWidth = (36.0 + 20.0 * u_clickPower) * u_dpr + max(along, 0.0) * (0.42 + 0.18 * u_clickPower);
        float perpMask = exp(-(perp * perp) / (coneWidth * coneWidth * 0.65));
        float frontWidth = (34.0 + 18.0 * u_clickPower) * u_dpr;
        float frontMask = exp(-pow((along - waveCenter) / frontWidth, 2.0));
        float lifeFade = 1.0 - smoothstep(0.30, 0.95, u_clickAge);
        clickSurge = alongMask * perpMask * frontMask * lifeFade * (0.72 + 0.45 * u_clickPower);
      }

      // Free unclipped displacement across cell boundaries opposite to pointer movement
      float hoverDisp = prox * (0.09 + 0.06 * wave + min(speed * 0.0028, 0.18));
      vec2 totalDisp = u_oppDir * hoverDisp + u_clickDir * (clickSurge * 0.34);
      float shiftedD = hexDist(gv - totalDisp);

      float idleRadius = 0.21 + 0.045 * sin(u_time * 1.05 + seed * 6.2831);
      float fillRadius = clamp(
        idleRadius + prox * (0.19 + 0.055 * wave) + ring * 0.08 + axisFade * 0.055 + clickSurge * 0.16,
        0.14,
        0.45
      );
      float inHex = 1.0 - smoothstep(fillRadius - aa, fillRadius + aa, shiftedD);
      if (inHex <= 0.001) return;

      float bevel = 0.90 + 0.18 * (1.0 - clamp(shiftedD * 2.0, 0.0, 1.0));
      float energy = clamp(
        (0.04
        + prox * (0.58 + 0.24 * wave)
        + ring * 0.44
        + axisFade * 0.28
        + clickSurge * 0.62
        + flicker * (0.05 + prox * 0.22)) * bevel,
        0.0,
        1.0
      );

      // Keep the more energetic overlapping hexagon visually in front
      float score = energy * inHex;
      if (score > bestEnergy * bestAlpha) {
        bestAlpha = max(bestAlpha, inHex);
        bestEnergy = mix(bestEnergy, energy, inHex);
      } else {
        bestAlpha = max(bestAlpha, inHex * 0.85);
      }
    }

    void main() {
      vec2 frag = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);

      // Fine-grained pointy-top hexagonal lattice (16px flat-to-flat)
      float s = 16.0 * u_dpr;
      vec2 uv = frag / s;
      vec4 hc = hexCoords(uv);
      vec2 baseAxial = toAxial(hc.zw);
      vec2 baseHexCenter = hc.zw * s;

      vec4 phc = hexCoords(u_pointer / s);
      vec2 pAxial = toAxial(phc.zw);

      float speed = length(u_vel);
      float velStrength = clamp(speed / (380.0 * u_dpr), 0.0, 1.0);
      float baseRadius = 185.0 * u_dpr;
      float pulseMax = baseRadius * (1.35 + 0.35 * velStrength);
      float pulseDist = mod(u_time * 125.0 * u_dpr, pulseMax);
      float aa = 1.2 / s;

      // Evaluate current hex + all 6 axial neighbors so displaced tiles cross cell borders cleanly
      float inHex = 0.0;
      float energy = 0.0;
      evalHexTile(uv, baseAxial, pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2( 1.0,  0.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2(-1.0,  0.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2( 0.0,  1.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2( 0.0, -1.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2( 1.0, -1.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);
      evalHexTile(uv, baseAxial + vec2(-1.0,  1.0), pAxial, s, aa, baseRadius, velStrength, speed, pulseMax, pulseDist, inHex, energy);

      // Underlying stationary honeycomb wireframe
      vec2 toBase = baseHexCenter - u_pointer;
      float baseDist = length(toBase);
      float baseProx = exp(-(baseDist * baseDist) / (baseRadius * baseRadius * 0.56));
      float basePulseFade = 1.0 - smoothstep(baseRadius * 0.72, pulseMax, baseDist);
      float baseRing = exp(-pow((baseDist - pulseDist) / (20.0 * u_dpr), 2.0)) * 0.42 * basePulseFade;
      float edgeDist = 0.5 - hexDist(hc.xy);
      float wire = (1.0 - smoothstep(0.0, aa * 1.3, edgeDist)) * (0.06 + baseProx * 0.24 + baseRing * 0.20 + energy * 0.14);

      // Dark mode: luminance-capped cobalt/cyan so light & accent text stays high-contrast
      vec3 darkBg = vec3(0.022, 0.036, 0.058);
      vec3 darkDim = vec3(0.048, 0.112, 0.185);
      vec3 darkMid = vec3(0.082, 0.285, 0.490);
      vec3 darkHot = vec3(0.155, 0.455, 0.710);
      vec3 darkWire = vec3(0.220, 0.575, 0.860);
      vec3 darkHex = mix(darkDim, darkMid, smoothstep(0.08, 0.58, energy));
      darkHex = mix(darkHex, darkHot, smoothstep(0.65, 0.98, energy));
      vec3 darkCol = mix(darkBg, darkHex, inHex * (0.18 + energy * 0.46));
      darkCol += darkWire * wire * 0.40;

      // Light mode: airy high-luminance ice-blue so dark & Prussian text stays crisp
      vec3 lightBg = vec3(0.958, 0.972, 0.988);
      vec3 lightDim = vec3(0.878, 0.918, 0.958);
      vec3 lightMid = vec3(0.640, 0.800, 0.920);
      vec3 lightHot = vec3(0.455, 0.695, 0.875);
      vec3 lightWire = vec3(0.510, 0.725, 0.885);
      vec3 lightHex = mix(lightDim, lightMid, smoothstep(0.10, 0.60, energy));
      lightHex = mix(lightHex, lightHot, smoothstep(0.66, 0.98, energy));
      vec3 lightCol = mix(lightBg, lightHex, inHex * (0.16 + energy * 0.36));
      lightCol = mix(lightCol, lightWire, wire * 0.30);

      vec3 col = mix(lightCol, darkCol, u_dark);
      gl_FragColor = vec4(col, 1.0);
    }
  `

  function compile(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader)
      return null
    }
    return shader
  }

  onMount(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    let targetX = width * 0.62
    let targetY = height * 0.36
    let pointerX = targetX
    let pointerY = targetY
    let lastInputX = targetX
    let lastInputY = targetY
    let moveDirX = 1
    let moveDirY = 0
    let velX = 0
    let velY = 0
    let active = 0.8
    let hasMoved = false

    let clickX = targetX
    let clickY = targetY
    let clickDirX = -1
    let clickDirY = 0
    let clickStart = -1
    let clickPower = 0.7
    let recentMotion = 0.4

    const updateMoveDir = (dx: number, dy: number, blend: number) => {
      const len = Math.hypot(dx, dy)
      if (len < 1.5) return
      const nx = dx / len
      const ny = dy / len
      const bx = moveDirX * (1 - blend) + nx * blend
      const by = moveDirY * (1 - blend) + ny * blend
      const blen = Math.hypot(bx, by)
      if (blen > 0.001) {
        moveDirX = bx / blen
        moveDirY = by / blen
      } else {
        moveDirX = nx
        moveDirY = ny
      }
    }

    const onPointerMove = (event: PointerEvent | MouseEvent) => {
      if (!hasMoved && event.clientX <= 1 && event.clientY <= 1) return
      const dx = event.clientX - lastInputX
      const dy = event.clientY - lastInputY
      if (hasMoved) {
        updateMoveDir(dx, dy, 0.35)
        recentMotion = Math.min(1, recentMotion * 0.7 + Math.hypot(dx, dy) / 55)
      }
      lastInputX = event.clientX
      lastInputY = event.clientY
      hasMoved = true
      targetX = event.clientX
      targetY = event.clientY
      active = 1
      if (reduced) triggerRender?.()
    }

    const onPointerDown = (event: PointerEvent) => {
      const dx = event.clientX - lastInputX
      const dy = event.clientY - lastInputY
      const deltaLen = Math.hypot(dx, dy)
      if (deltaLen > 2) {
        updateMoveDir(dx, dy, 1)
      }
      lastInputX = event.clientX
      lastInputY = event.clientY
      hasMoved = true
      targetX = event.clientX
      targetY = event.clientY
      active = 1
      clickX = event.clientX
      clickY = event.clientY
      clickDirX = -moveDirX
      clickDirY = -moveDirY
      clickPower = Math.max(0.25, Math.min(1.25, Math.max(deltaLen / 220, recentMotion)))
      clickStart = performance.now()
      if (reduced) triggerRender?.()
    }

    const onPointerLeave = () => {
      active = 0.55
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    let raf = 0
    let hidden = document.hidden

    const onVisibility = () => {
      hidden = document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (gl) {
      const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
      const program = vs && fs ? gl.createProgram() : null

      if (program && vs && fs) {
        gl.attachShader(program, vs)
        gl.attachShader(program, fs)
        gl.linkProgram(program)

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program)

          const buffer = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          )

          const posLoc = gl.getAttribLocation(program, 'a_pos')
          gl.enableVertexAttribArray(posLoc)
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

          const uRes = gl.getUniformLocation(program, 'u_res')
          const uPointer = gl.getUniformLocation(program, 'u_pointer')
          const uVel = gl.getUniformLocation(program, 'u_vel')
          const uOppDir = gl.getUniformLocation(program, 'u_oppDir')
          const uClickPos = gl.getUniformLocation(program, 'u_clickPos')
          const uClickDir = gl.getUniformLocation(program, 'u_clickDir')
          const uClickAge = gl.getUniformLocation(program, 'u_clickAge')
          const uClickPower = gl.getUniformLocation(program, 'u_clickPower')
          const uTime = gl.getUniformLocation(program, 'u_time')
          const uDark = gl.getUniformLocation(program, 'u_dark')
          const uActive = gl.getUniformLocation(program, 'u_active')
          const uDpr = gl.getUniformLocation(program, 'u_dpr')

          const resize = () => {
            width = window.innerWidth
            height = window.innerHeight
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.max(1, Math.floor(width * dpr))
            canvas.height = Math.max(1, Math.floor(height * dpr))
            gl.viewport(0, 0, canvas.width, canvas.height)
          }
          resize()
          window.addEventListener('resize', resize, { passive: true })

          const idleWaypoints: readonly [number, number][] = [
            [0.68, 0.34],
            [0.30, 0.42],
            [0.72, 0.64],
            [0.36, 0.26],
            [0.64, 0.72],
            [0.26, 0.62],
          ]
          const dwellSec = 3.6
          const travelSec = 0.42
          const cycleSec = dwellSec + travelSec

          const start = performance.now()
          let lastNow = start
          const render = (now: number) => {
            if (!hidden) {
              const dt = Math.min(Math.max((now - lastNow) * 0.001, 0.001), 0.05)
              lastNow = now
              const t = reduced ? 1.2 : (now - start) * 0.001

              if (!hasMoved && !reduced) {
                const seg = Math.floor(t / cycleSec)
                const localT = t - seg * cycleSec
                const from = idleWaypoints[seg % idleWaypoints.length]
                const to = idleWaypoints[(seg + 1) % idleWaypoints.length]
                let nextX = width * from[0]
                let nextY = height * from[1]
                if (localT > dwellSec) {
                  const u = Math.min((localT - dwellSec) / travelSec, 1)
                  const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
                  nextX = width * (from[0] + (to[0] - from[0]) * ease)
                  nextY = height * (from[1] + (to[1] - from[1]) * ease)
                  updateMoveDir(nextX - targetX, nextY - targetY, 0.45)
                }
                targetX = nextX
                targetY = nextY
                lastInputX = nextX
                lastInputY = nextY
              }

              const prevX = pointerX
              const prevY = pointerY
              const follow = reduced ? 1 : 1 - Math.exp(-18 * dt)
              pointerX += (targetX - pointerX) * follow
              pointerY += (targetY - pointerY) * follow
              velX = ((pointerX - prevX) / dt) * 0.26
              velY = ((pointerY - prevY) / dt) * 0.26
              recentMotion *= Math.pow(0.94, dt * 60)

              const clickAge = clickStart >= 0 && !reduced ? (now - clickStart) * 0.001 : -1

              gl.uniform2f(uRes, canvas.width, canvas.height)
              gl.uniform2f(uPointer, pointerX * dpr, pointerY * dpr)
              gl.uniform2f(uVel, velX * dpr, velY * dpr)
              gl.uniform2f(uOppDir, -moveDirX, -moveDirY)
              gl.uniform2f(uClickPos, clickX * dpr, clickY * dpr)
              gl.uniform2f(uClickDir, clickDirX, clickDirY)
              gl.uniform1f(uClickAge, clickAge)
              gl.uniform1f(uClickPower, clickPower)
              gl.uniform1f(uTime, t)
              gl.uniform1f(uDark, darkFlag)
              gl.uniform1f(uActive, active)
              gl.uniform1f(uDpr, dpr)
              gl.drawArrays(gl.TRIANGLES, 0, 6)
            }

            if (!reduced) {
              raf = requestAnimationFrame(render)
            }
          }

          triggerRender = () => {
            if (reduced) render(performance.now())
          }

          raf = requestAnimationFrame(render)

          return () => {
            triggerRender = null
            cancelAnimationFrame(raf)
            window.removeEventListener('resize', resize)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('mousemove', onPointerMove)
            window.removeEventListener('pointerdown', onPointerDown)
            window.removeEventListener('pointerleave', onPointerLeave)
            document.removeEventListener('visibilitychange', onVisibility)
            gl.deleteBuffer(buffer)
            gl.deleteProgram(program)
            gl.deleteShader(vs)
            gl.deleteShader(fs)
          }
        }
      }
    }

    return () => {
      triggerRender = null
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  })
</script>

<canvas class="pixel-field" bind:this={canvas} aria-hidden="true"></canvas>
