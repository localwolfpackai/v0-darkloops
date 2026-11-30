// WCAG 2.2 AA contrast audit. Runs in the browser, not in Node.
// Usage: agent-browser eval "$(cat scripts/contrast-audit.js)"
// Checks every visible text node and placeholder: 4.5:1 normal text, 3:1 large text (24px, or 18.66px bold).
// Composites translucent text and background colors up the ancestor chain.
// Text over a gradient or image cannot be measured, so it is listed under "unverified" for a manual check.
;(() => {
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true })

  // Computed colors can be rgb(), color(srgb ...) or oklab(), so let the browser resolve them.
  // Painting over white and over black recovers both the color and its alpha.
  const paint = (value, backdrop) => {
    canvas.fillStyle = backdrop
    canvas.fillRect(0, 0, 1, 1)
    canvas.fillStyle = value
    canvas.fillRect(0, 0, 1, 1)
    return canvas.getImageData(0, 0, 1, 1).data
  }

  const colorOf = (value) => {
    const onWhite = paint(value, "#fff")
    const onBlack = paint(value, "#000")
    const alpha = Math.min(1, Math.max(0, 1 - (onWhite[0] - onBlack[0]) / 255))
    if (alpha === 0) return [0, 0, 0, 0]
    return [onBlack[0] / alpha, onBlack[1] / alpha, onBlack[2] / alpha, alpha]
  }

  const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1)

  const luminance = ([r, g, b]) => {
    const channel = (v) => {
      v /= 255
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
  }

  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
  }

  const pageBackground = () => {
    const body = colorOf(getComputedStyle(document.body).backgroundColor)
    if (body[3] > 0) return over(body, [255, 255, 255, 1])
    return over(colorOf(getComputedStyle(document.documentElement).backgroundColor), [255, 255, 255, 1])
  }

  const backgroundOf = (el) => {
    const layers = []
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const c = colorOf(getComputedStyle(n).backgroundColor)
      if (c[3] > 0) layers.push(c)
      if (c[3] === 1) break
    }
    return layers.reduceRight((bg, layer) => over(layer, bg), pageBackground())
  }

  // A computed ratio is meaningless over a gradient or image, so those are reported as unverified.
  const hasImageBackground = (el) => {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (getComputedStyle(n).backgroundImage !== "none") return true
      if (colorOf(getComputedStyle(n).backgroundColor)[3] === 1) return false
    }
    return false
  }

  const failures = []
  const unverified = []
  let checked = 0
  const seen = new Set()
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)

  while (walker.nextNode()) {
    const node = walker.currentNode
    const el = node.parentElement
    if (!node.textContent.trim() || !el || seen.has(el)) continue
    // Disabled controls are exempt under WCAG 1.4.3 (inactive user interface components).
    if (el.closest(".sr-only, [aria-hidden='true'], script, style, :disabled, [aria-disabled='true']")) continue

    const style = getComputedStyle(el)
    const rect = el.getBoundingClientRect()
    if (style.visibility === "hidden" || style.display === "none" || !rect.width || !rect.height) continue
    seen.add(el)
    if (hasImageBackground(el)) {
      unverified.push(node.textContent.trim().slice(0, 40))
      continue
    }
    checked++

    let opacity = 1
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity)

    const fg = colorOf(style.color)
    fg[3] *= opacity
    const bg = backgroundOf(el)
    const size = parseFloat(style.fontSize)
    const bold = parseInt(style.fontWeight, 10) >= 700
    const large = size >= 24 || (size >= 18.66 && bold)
    const required = large ? 3 : 4.5
    const actual = ratio(over(fg, bg), bg)

    if (actual < required) {
      failures.push({
        text: node.textContent.trim().slice(0, 40),
        ratio: Math.round(actual * 100) / 100,
        required,
        size,
        disabled: Boolean(el.closest(":disabled, [aria-disabled='true']")),
        className: String(el.className).slice(0, 80) || el.tagName,
      })
    }
  }

  // Placeholders are not text nodes, so check empty fields that show one.
  for (const el of document.querySelectorAll("input[placeholder], textarea[placeholder]")) {
    if (el.value || el.closest(".sr-only, [aria-hidden='true'], :disabled, [aria-disabled='true']")) continue
    const rect = el.getBoundingClientRect()
    if (getComputedStyle(el).visibility === "hidden" || !rect.width || !rect.height) continue
    if (hasImageBackground(el)) {
      unverified.push(el.placeholder.slice(0, 40))
      continue
    }
    checked++
    const style = getComputedStyle(el, "::placeholder")
    const bg = backgroundOf(el)
    const actual = ratio(over(colorOf(style.color), bg), bg)
    if (actual < 4.5) {
      failures.push({
        text: `placeholder: ${el.placeholder.slice(0, 28)}`,
        ratio: Math.round(actual * 100) / 100,
        required: 4.5,
        size: parseFloat(style.fontSize),
        disabled: false,
        className: String(el.className).slice(0, 80) || el.tagName,
      })
    }
  }

  return JSON.stringify({ checked, failed: failures.length, failures, unverified })
})()
