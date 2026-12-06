const target = { x: 0, y: 0, z: 0.3048, radius: 0.1 }
// Cover the 0.6096 m opening between the inner faces of the two gate piers.
const minimumWidth = 0.61
const minimumHeight = 0.7
const completedControls = new Set()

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
  return sx >= minimumWidth - Number.EPSILON && sz >= minimumHeight - Number.EPSILON
}

export function init() {
  completedControls.clear()
  return {
    message: '## Welcome to Plug the Wall\nLet’s start with the basic controls.',
    options: { next: 'showOrbit' },
  }
}

export function showOrbit() {
  return {
    message: 'The **viewport** is the area where you see the 3D scene. Hold the **right mouse button** and drag to rotate the camera around the scene. This is called **orbiting**. On a touchscreen, drag with one finger.',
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
    message: 'Hold the **middle mouse button** (press the scroll wheel) and drag to **pan** the view sideways or up and down. On a touchscreen, drag with two fingers together.',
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
    message: 'A **solid** is an object you can add to the scene. Click :box: **Box** in the upper-left toolbar, then click between the two teal banners to place a practice block.',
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
    message: 'Hold the **left mouse button** on the block and drag it. Release the button to finish moving it.',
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
    message: 'Scroll **up** to zoom in and **down** to zoom out. On a touchscreen, spread two fingers to zoom in and pinch to zoom out. Try both directions.',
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
    message: 'There’s a gap between the two walls. Let’s put a block in the middle of it.',
    options: { next: 'showPlacement' },
  }
}

export function showPlacement() {
  const instruction = 'Drag the block until its center is over the center of the gap. If the lesson stays on this step, orbit the camera and drag again to adjust the block’s depth.'
  let alreadySized = false
  return {
    message: `${instruction} If you need another block, click :box: **Box** and place one.`,
    options: {
      next: () => alreadySized ? showSuccess() : showResize(),
      highlight_sphere: target,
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
    message: `A new block is too narrow and too short to fill this gap. Select the block to show the **triad**, the three arrows at its center. Click and hold each **square handle**, then drag outward until the block is at least **${minimumWidth} m wide** and **${minimumHeight} m tall**. The chip beside the handle shows the current size in meters.`,
    options: {
      next: 'showSuccess',
      on: {
        type: 'entityChanged',
        where: ({ entity }) => isCenteredBox(entity) && meetsGapMinimums(entity.params),
      },
    },
  }
}

export function showSuccess() {
  return {
    message: '## Congratulations!\nYou plugged the gap and completed **Plug the Wall**.\n\nClick the **Plugboard icon** in the upper-left corner to exit the scene. Then choose **Tutorials** from the main menu to try another lesson.',
    options: null,
  }
}
