const count = 12
const spokeId = 'spoke'
const rimId = 'rim_segment'

function hasWheel({ document }) {
  const poses = new Map(document.poses.map((pose) => [pose.id, pose]))
  return document.instances.some((pattern) => {
    if (pattern.kind !== 'circular-pattern' || pattern.draft || pattern.repetitions !== count
      || pattern.seedIds.length !== 2 || !pattern.seedIds.includes(spokeId) || !pattern.seedIds.includes(rimId)
      || pattern.children.length !== 2 * (count - 1)) return false
    const center = poses.get(pattern.sphereId)
    if (!center || Math.hypot(center.pos[0], center.pos[1]) >= 0.003) return false
    const [, x, y] = center.quat
    const axisZ = 1 - 2 * (x * x + y * y)
    if (Math.abs(axisZ) < 0.99999) return false
    return pattern.children.every((copy) => {
      const pose = poses.get(copy.id)
      const angle = Math.sign(axisZ) * 2 * Math.PI * copy.patternIndex / count
      const radius = copy.seedId === spokeId ? 0.52 : 0.86
      return copy.visible !== false && pose && Math.hypot(
        pose.pos[0] - radius * Math.cos(angle),
        pose.pos[1] - radius * Math.sin(angle),
        pose.pos[2] - 0.3,
      ) < 0.003
    })
  })
}

export function init() {
  return {
    message: '## Reinventing the Wheel\nThe gold cylinder is the hub, the center of the wheel. One teal spoke reaches out to one short rim cylinder. Fill in the rest of the circle.',
    options: { next: 'buildWheel' },
  }
}

export function buildWheel() {
  return {
    message: {
      desktop: `A **Circular Pattern** makes evenly spaced copies around an axis. Click **Circular Pattern** in the upper-left toolbar, then click the **center of the gold hub’s top face**. A small gray sphere marks the center.

Under **Instances** on the left, select **Spoke** and **Rim segment**. Set **Instance count** to **${count}**, press Enter, and click the checkmark.

Something missing or off-center? Reopen **Circular Pattern** from **Instances** to fix it.`,
      mobile: `A **Circular Pattern** makes evenly spaced copies around an axis. Tap **Circular Pattern** (in **Patterns**), then tap the **center of the gold hub’s top face**. A small gray sphere marks the center.

Under **Instances**, select **Spoke** and **Rim segment**. Set **Instance count** to **${count}** and tap the checkmark.

Something missing or off-center? Reopen **Circular Pattern** from **Instances** to fix it.`,
    },
    options: {
      next: 'finished',
      highlight_pos: { tool: 'circular-pattern' },
      highlight_sphere: { x: 0, y: 0, z: 0.3, radius: 0.105 },
      on: { type: 'documentChanged', where: hasWheel },
    },
  }
}

export function finished() {
  return {
    message: {
      desktop: '## Congratulations!\nTwelve spokes connect the hub to a ring of twelve short cylinders. The wheel is complete!\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
      mobile: '## Congratulations!\nTwelve spokes connect the hub to a ring of twelve short cylinders. The wheel is complete!\n\nTap the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
    },
    options: null,
  }
}
