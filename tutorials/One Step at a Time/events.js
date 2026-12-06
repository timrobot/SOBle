const count = 5
const run = 0.3
const rise = 0.2
const starterId = 'starter_step'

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

export function buildStairs() {
  return {
    message: `A **Linear Pattern** makes copies a fixed distance apart. Click **Linear Pattern** in the upper-left toolbar, then select **Starter step** under **Instances** on the left.

Set **Instance count** to **${count}**, including the starter. Set the red **X** spacing to **${run} m** toward the landing and the blue **Z** spacing to **${rise} m** up. Leave the other fields at zero. Press Enter after each value, then click the checkmark in the pattern dialog.

If the stairs don’t reach the landing, click the **Linear Pattern** row under **Instances** to correct it.`,
    options: {
      next: 'finished',
      highlight_pos: { tool: 'linear-pattern' },
      on: { type: 'documentChanged', where: hasStaircase },
    },
  }
}

export function finished() {
  return {
    message: '## Congratulations!\nYour five steps climb all the way to the landing. One starting step set the shape of the whole flight.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
    options: null,
  }
}
