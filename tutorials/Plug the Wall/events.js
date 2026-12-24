const target = { x: 0, y: 0, z: 0.3048, radius: 0.1 }
// Cover the 2 ft (0.6096 m) opening between the inner faces of the two gate
// piers. Sizes are set in inches, the UI's unit, and checked in meters.
const INCH = 0.0254
const minimumWidthInches = 24
const minimumHeightInches = 28
const minimumWidth = minimumWidthInches * INCH
const minimumHeight = minimumHeightInches * INCH
const sizeMargin = 0.0005 // meters: rounding room for sizes typed or dragged in inches
const completedControls = new Set()
// The outline: a fresh 12 in block (the Box tool's default) at the gap center
// while the player places theirs, then the size that plugs the gap, standing on
// the ground. Its center stays within `target`, so a block matching it passes.
const blockInches = 12
const placementOutline = { x: target.x, y: target.y, z: target.z, sx: blockInches * INCH, sy: blockInches * INCH, sz: blockInches * INCH }
const pluggedOutline = { ...placementOutline, z: minimumHeight / 2, sx: minimumWidth, sz: minimumHeight }
// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}

function completeControl(control) {
  if (completedControls.has(control)) return false
  completedControls.add(control)
  return true
}

function centerInGap([x, y, z]) {
  return Math.hypot(x - target.x, y - target.y, z - target.z) <= target.radius
}

function isCenteredBox(entity) {
  return entity.type === 'box' && centerInGap(entity.position)
}

function meetsGapMinimums({ sx, sz } = {}) {
  return sx >= minimumWidth - sizeMargin && sz >= minimumHeight - sizeMargin
}

export function init() {
  completedControls.clear()
  return {
    message: '## Plug the Wall\nThis time you’re the builder: there’s a gap in this wall, and you’ll make a block to plug it. First, let’s get a good look around.',
    options: { next: 'showOrbit' },
  }
}

export function showOrbit() {
  return {
    message: {
      desktop: 'Hold the **right mouse button** and drag to **orbit** the camera around the scene.',
      mobile: 'Drag the background with **one finger** to **orbit** the camera around the scene.',
    },
    options: {
      next: 'showPan',
      on: {
        type: 'cameraChanged',
        where: ({ control }) => control === 'orbit' && completeControl('orbit'),
      },
    },
  }
}

export function showPan() {
  return {
    message: {
      desktop: 'Hold the **middle mouse button** (the scroll wheel) and drag to **pan** the view.',
      mobile: 'Drag with **two fingers** together to **pan** the view.',
    },
    options: {
      next: 'showPracticeBox',
      on: {
        type: 'cameraChanged',
        where: ({ control }) => control === 'pan' && completeControl('pan'),
      },
    },
  }
}

export function showPracticeBox() {
  return {
    message: {
      desktop: 'A **solid** is an object in the scene. Click :box: **Box** in the upper-left toolbar, then click between the two teal banners to place a practice block.',
      mobile: 'A **solid** is an object in the scene. Tap :box: **Box** (in **Shapes**), then tap between the two teal banners to place a practice block.',
    },
    options: {
      next: 'showMove',
      highlight_pos: { tool: 'box' },
      on: {
        type: 'entityChanged',
        where: ({ operation, entity }) => operation === 'created' && entity.type === 'box',
      },
    },
  }
}

export function showMove() {
  return {
    message: {
      desktop: 'Drag the block with the **left mouse button** to move it.',
      mobile: 'Drag the block with **one finger** to move it.',
    },
    options: {
      next: 'showZoom',
      on: {
        type: 'entityChanged',
        where: ({ source, entity }) =>
          source === 'drag' && entity.type === 'box' && completeControl('move'),
      },
    },
  }
}

export function showZoom() {
  const directions = new Set()
  return {
    message: {
      desktop: 'Scroll **up** to zoom in and **down** to zoom out. Try both directions.',
      mobile: 'Spread **two fingers** to zoom in and pinch to zoom out. Try both directions.',
    },
    options: {
      next: 'showGap',
      on: {
        type: 'cameraChanged',
        where: ({ control, direction }) => {
          if (control !== 'zoom' || (direction !== 'in' && direction !== 'out') || directions.has(direction)) return false
          directions.add(direction)
          return directions.size === 2
        },
      },
    },
  }
}

export function showGap() {
  return {
    message: 'Now for the gap between the two walls. Let’s put a block in the middle of it.',
    options: { next: 'showPlacement' },
  }
}

export function showPlacement() {
  const instruction = 'Drag the block until its center is over the center of the gap. If it looks like the block is centered but the tutorial doesn’t move on, try rotating the scene. You might find that the block is not actually in the correct position.'
  let alreadySized = false
  return {
    message: instruction,
    options: {
      next: () => alreadySized ? showSuccess() : showResize(),
      highlight_outline: placementOutline,
      on: {
        type: 'entityChanged',
        where: ({ entity }) => {
          if (!isCenteredBox(entity)) return false
          alreadySized = meetsGapMinimums(entity.params)
          return true
        },
      },
    },
  }
}

export function showResize() {
  return {
    message: {
      desktop: `The block is too small for the gap. Turn on **Scale** in the toolbar and drag the block until it is at least **${feetInches(minimumWidthInches)} wide** and **${feetInches(minimumHeightInches)} tall**. Turn **Scale** off to move parts again.`,
      mobile: `The block is too small for the gap. Pick **Scale** (in **Transform**) and drag the block until it is at least **${feetInches(minimumWidthInches)} wide** and **${feetInches(minimumHeightInches)} tall**. Pick **Translate** to move parts again.`,
    },
    options: {
      next: 'showSuccess',
      highlight_pos: { tool: 'scale' },
      highlight_outline: pluggedOutline,
      on: {
        type: 'entityChanged',
        where: ({ entity }) => isCenteredBox(entity) && meetsGapMinimums(entity.params),
      },
    },
  }
}

export function showSuccess() {
  return {
    message: {
      desktop: '## Congratulations!\nYou plugged the gap and completed **Plug the Wall**.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYou plugged the gap and completed **Plug the Wall**.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
