const travel = 3
const guideOffset = 0.29
const trainCouplerId = 'train_coupler'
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

export function makeTrackConnector() {
  return {
    message: `Click **Create Mate**, then click the center of the gold plate’s **top face** between the rails. Look for **+Z center**. Check **Move**, enter **${guideOffset} m** in **Offset Z** to raise the connector to the train’s height, choose **Rotate about Y**, and enter **90°** so it points down the track. Click the checkmark to save.`,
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
    message: 'Click **Create Mate** again. This time pick the center of the **flat gold plate on the front of the train**, called **Train coupler**. Pick its **top face** so the origin reads **+Z center**. Check **Move**, choose **Rotate about Y**, and enter **90°**. Leave all offsets at zero and click the checkmark.',
    options: {
      next: 'attachTrain',
      highlight_pos: { tool: 'create-mate' },
      on: { type: 'documentChanged', where: ({ document }) => couplers(document).length > 0 },
    },
  }
}

export function attachTrain() {
  return {
    message: 'A **Slider mate** lets parts move along one straight axis. Click **Slider** in the toolbar. In **Mate features** on the left, select your **track guide connector first** and your **train coupler connector second**. Use the small X on a connector chip to remove a wrong pick.',
    options: {
      next: 'setLimits',
      highlight_pos: { tool: 'slider' },
      on: { type: 'documentChanged', where: ({ document }) => Boolean(findSlider(document)) },
    },
  }
}

export function setLimits() {
  return {
    message: `Check **Limits** in the Slider dialog. Enter **-${travel} m** in **Min** and **${travel} m** in **Max**, then click the checkmark to solve. If you already solved the mate, reopen it from **Mate features**. If you canceled it, create a new Slider with the track connector first and the train connector second.`,
    options: {
      next: 'driveTrain',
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

export function driveTrain() {
  const stops = new Set()
  let sliderId
  return {
    message: 'Zoom out until you can see both red markers. Select the train to show its triad. Drag the **arrow that points along the rails** until the train stops. Release, then drag the same arrow the other way to the second stop.',
    options: {
      next: 'finished',
      on: {
        type: 'documentChanged',
        where: ({ document, transform }) => {
          const slider = findSlider(document, true)
          if (slider?.id !== sliderId) {
            sliderId = slider?.id
            stops.clear()
          }
          if (!slider || transform?.type !== 'translate' || !isTrainPart(document, transform.entityId)) return false
          const position = document.poses?.find(({ id }) => id === trainCouplerId)?.pos?.[0]
          if (closeTo(Math.abs(position), travel, 0.005)) stops.add(Math.sign(position))
          return stops.size === 2
        },
      },
    },
  }
}

export function finished() {
  return {
    message: '## Congratulations!\nYou put the train on its rails with a Slider mate and drove it to both travel stops.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials** to try another lesson.',
    options: null,
  }
}
