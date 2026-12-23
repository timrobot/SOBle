// Lengths are meters (the stop markers in Tracks.xml sit at ±3 m); the text
// shows them in inches, the UI's unit, rounded so typing them passes the 1 mm checks.
const travel = 3
const guideOffset = 0.29
const inches = (meters) => +(meters / 0.0254).toFixed(2)
const trainCouplerId = 'train_coupler'
// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}
const closeTo = (value, target, tolerance = 0.001) =>
  Number.isFinite(value) && Math.abs(value - target) < tolerance

function connectors(document, instanceId, localHeight, offsetZ) {
  return (document?.mates ?? []).filter((mate) => {
    const origin = mate.origin
    return mate.type === 'create-mate' && !mate.draft && mate.valid !== false
      && origin?.instanceId === instanceId && origin.localPos?.length === 3
      && Math.hypot(origin.localPos[0], origin.localPos[1], origin.localPos[2] - localHeight) < 0.001
      && Math.abs(origin.localQuat?.[0]) > 0.9999
      && mate.move && mate.rotation?.axis === 'y' && closeTo(mate.rotation.degrees, 90)
      && Math.hypot(mate.offset?.x ?? 0, mate.offset?.y ?? 0, (mate.offset?.z ?? 0) - offsetZ) < 0.001
  })
}

const guides = (document) => connectors(document, 'track_guide', 0.023, guideOffset)
const couplers = (document) => connectors(document, trainCouplerId, 0.03, 0)

function findSlider(document, requireLimits = false) {
  const guideIds = new Set(guides(document).map(({ id }) => id))
  const couplerIds = new Set(couplers(document).map(({ id }) => id))
  return (document?.mates ?? []).find((mate) => {
    const [guide, coupler] = mate.connectors ?? []
    if (mate.type !== 'slider' || guide?.source !== 'feature' || !guideIds.has(guide.mateId)
      || coupler?.source !== 'feature' || !couplerIds.has(coupler.mateId)
      || mate.alignFlip || (mate.alignReorient ?? 0) % 4 !== 0 || mate.offsetEnabled) return false
    return !requireLimits || (!mate.draft && mate.valid === true && mate.limitsEnabled
      && closeTo(mate.limitMin, -travel) && closeTo(mate.limitMax, travel))
  })
}

export function init() {
  return {
    message: '## All Aboard\nThe engine, coal wagon, and two passenger cars are ready to go. Let’s keep the whole train on the rails.',
    options: { next: 'makeTrackConnector' },
  }
}

const trackSettings = `Check **Move**, enter **${feetInches(inches(guideOffset))}** in **Offset Z** to lift it to the train’s height, choose **Rotate about Y**, and enter **90°** so it points down the track.`

export function makeTrackConnector() {
  return {
    message: {
      desktop: `Click **Create Mate** in the toolbar, then click the center of the gold plate’s **top face** between the rails (**+Z center**). ${trackSettings} Click the checkmark.`,
      mobile: `Tap **Create Mate** (in **Mates**), then tap the center of the gold plate’s **top face** between the rails (**+Z center**). ${trackSettings} Tap the checkmark.`,
    },
    options: {
      next: 'makeTrainConnector',
      highlight_pos: { tool: 'create-mate' },
      highlight_sphere: { x: 0, y: 0, z: 0.10, radius: 0.11 },
      on: { type: 'documentChanged', where: ({ document }) => guides(document).length > 0 },
    },
  }
}

export function makeTrainConnector() {
  return {
    message: {
      desktop: 'Click **Create Mate** again and click the **top face** of the **Train coupler**, the flat gold plate on the front of the train (**+Z center**). Check **Move**, choose **Rotate about Y**, enter **90°**, and click the checkmark.',
      mobile: 'Tap **Create Mate** again and tap the **top face** of the **Train coupler**, the flat gold plate on the front of the train (**+Z center**). Check **Move**, choose **Rotate about Y**, enter **90°**, and tap the checkmark.',
    },
    options: {
      next: 'attachTrain',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => couplers(document).length > 0 },
    },
  }
}

export function attachTrain() {
  return {
    message: {
      desktop: 'A **Slider mate** lets parts move along one straight axis. Click **Slider** in the toolbar. In **Mate features** on the left, select the **track connector first**, then the **train connector**. The X on a chip removes a wrong pick.',
      mobile: 'A **Slider mate** lets parts move along one straight axis. Tap **Slider** (in **Mates**). In **Mate features**, select the **track connector first**, then the **train connector**. The X on a chip removes a wrong pick.',
    },
    options: {
      next: 'setLimits',
      highlight_pos: { tool: 'slider' },
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findSlider(document)) },
    },
  }
}

export function setLimits() {
  return {
    message: {
      desktop: `Check **Limits** in the Slider dialog, enter **${feetInches(-inches(travel))}** in **Min** and **${feetInches(inches(travel))}** in **Max**, then click the checkmark. Already saved it? Reopen it from **Mate features**.`,
      mobile: `Check **Limits** in the Slider dialog, enter **${feetInches(-inches(travel))}** in **Min** and **${feetInches(inches(travel))}** in **Max**, then tap the checkmark. Already saved it? Reopen it from **Mate features**.`,
    },
    options: {
      next: 'driveForward',
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findSlider(document, true)) },
    },
  }
}

function isTrainPart(document, entityId) {
  const train = new Set([trainCouplerId])
  const welds = document.mates.filter((mate) => mate.type === 'fastened' && mate.internal && mate.valid && !mate.draft)
  for (const partId of train) {
    if (partId === entityId) return true
    for (const { connectors: [first, second] } of welds) {
      const a = first?.instanceId
      const b = second?.instanceId
      if (!a || !b) continue
      if (a === partId) train.add(b)
      if (b === partId) train.add(a)
    }
  }
  return false
}

// The outline: the engine (every part in assembly.json) standing at a stop.
// Its bounds run 1.32 m along the track, centered 0.53 m behind the coupler
// plate, which the Slider stops at x = ±travel.
const engineBehindCoupler = 0.53
const engineOutline = (stop) => ({ x: stop - engineBehindCoupler, y: 0, z: 0.438, sx: 1.32, sy: 0.53, sz: 0.677 })
const stopTolerance = 0.0254 // a train within an inch of a stop has reached it

/** A step that waits for a drag of any train part to bring the coupler plate to `stop` (meters along X). */
function driveTo(stop, message, next) {
  return {
    message,
    options: {
      next,
      highlight_outline: engineOutline(stop),
      on: {
        type: 'documentChanged',
        where: ({ document, transform }) => {
          if (!findSlider(document, true) || transform?.type !== 'translate' || !isTrainPart(document, transform.entityId)) return false
          const position = document.poses?.find(({ id }) => id === trainCouplerId)?.pos?.[0]
          return closeTo(position, stop, stopTolerance)
        },
      },
    },
  }
}

export function driveForward() {
  return driveTo(travel, {
    desktop: 'Scroll down to zoom out until you see the red marker ahead of the engine. Drag the **train** with the **left mouse button** along the rails into the **green outline**. The Slider’s limit stops it there.',
    mobile: 'Pinch to zoom out until you see the red marker ahead of the engine. Drag the **train** with **one finger** along the rails into the **green outline**. The Slider’s limit stops it there.',
  }, 'driveBack')
}

export function driveBack() {
  return driveTo(-travel, 'First stop! Now drag the train the other way, all the way back into the green outline at the other red marker.', 'finished')
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYou put the train on its rails with a Slider mate and drove it to both travel stops.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
      mobile: '## Congratulations!\nYou put the train on its rails with a Slider mate and drove it to both travel stops.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    },
    options: null,
  }
}
