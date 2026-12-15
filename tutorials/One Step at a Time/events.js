const count = 5
// Step spacing in meters (it meets Landing.xml); the text shows inches, the
// UI's unit, rounded so typing them stays inside the 3 mm check.
const run = 0.3
const rise = 0.2
const inches = (meters) => +(meters / 0.0254).toFixed(2)
const starterId = 'starter_step'
// A length in inches as the UI shows it: 12 in or more in feet and inches (`2 ft 4 in`).
function feetInches(inches) {
  const n = +Math.abs(inches).toFixed(2)
  const ft = Math.floor(n / 12)
  const rest = +(n - ft * 12).toFixed(2)
  const text = ft ? `${ft} ft${rest ? ` ${rest} in` : ''}` : `${rest} in`
  return inches < 0 ? `-${text}` : text
}

function hasStaircase({ document }) {
  const poses = new Map(document.poses.map((pose) => [pose.id, pose]))
  function isStep(id, index) {
    const pose = poses.get(id)
    return pose && Math.hypot(pose.pos[0] + 0.75 - index * run, pose.pos[1], pose.pos[2] - 0.1 - index * rise) < 0.003
      && Math.abs(pose.quat[0]) > 0.99999
  }
  return isStep(starterId, 0) && document.instances.some((pattern) =>
    pattern.kind === 'linear-pattern' && !pattern.draft && pattern.repetitions === count
    && pattern.seedIds.length === 1 && pattern.seedIds[0] === starterId
    && pattern.children.length === count - 1
    && pattern.children.every((step) => step.visible !== false && isStep(step.id, step.patternIndex)))
}

export function init() {
  return {
    message: '## One Step at a Time\nThe upper landing is out of reach. There’s one step at the bottom and room for four more.',
    options: { next: 'buildStairs' },
  }
}

const spacing = `Set **Instance count** to **${count}**, including the starter, the red **X** spacing to **${feetInches(inches(run))}** and the blue **Z** spacing to **${feetInches(inches(rise))}**. Leave the rest at zero.`

export function buildStairs() {
  return {
    message: {
      desktop: `A **Linear Pattern** makes copies a fixed distance apart. Click **Linear Pattern** in the upper-left toolbar, then select **Starter step** under **Instances** on the left.

${spacing} Press Enter after each value, then click the checkmark.

Stairs miss the landing? Click the **Linear Pattern** row under **Instances** to fix it.`,
      mobile: `A **Linear Pattern** makes copies a fixed distance apart. Tap **Linear Pattern** (in **Patterns**), then select **Starter step** under **Instances**.

${spacing} Then tap the checkmark.

Stairs miss the landing? Tap the **Linear Pattern** row under **Instances** to fix it.`,
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'linear-pattern' },
      on: { type: 'documentChanged', where: hasStaircase },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nYour five steps climb all the way to the landing. One starting step set the shape of the whole flight.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
      mobile: '## Congratulations!\nYour five steps climb all the way to the landing. One starting step set the shape of the whole flight.\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
    },
    options: null,
  }
}
