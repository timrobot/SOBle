const wheels = ['front_wheel', 'rear_wheel']

function hasMirroredWheels({ document }) {
  const poses = new Map(document.poses.map((pose) => [pose.id, pose]))
  return document.instances.some((pattern) =>
    pattern.kind === 'mirror' && !pattern.draft && pattern.plane?.instanceId === 'center_plate'
    && pattern.seedIds.length === wheels.length && pattern.children.length === wheels.length
    && wheels.every((id) => {
      if (!pattern.seedIds.includes(id)) return false
      const copy = pattern.children.find((child) => child.seedId === id)
      const sourcePose = poses.get(id)
      const copyPose = poses.get(copy?.id)
      if (!sourcePose || !copyPose || copy.visible === false) return false
      const [x, y, z] = sourcePose.pos
      return Math.hypot(copyPose.pos[0] + x, copyPose.pos[1] - y, copyPose.pos[2] - z) < 0.003
    }))
}

export function init() {
  return {
    message: '## Mirror mirror\nOur little buggy has wheels on one side and bare axles on the other. Let’s make the two sides match.',
    options: { next: 'mirrorWheels' },
  }
}

export function mirrorWheels() {
  return {
    message: `**Mirror** makes a flipped copy across a flat surface, like a reflection. Click **Mirror** in the upper-left toolbar. Click the **broad gold face of the Center plate facing the two wheels**. Look for **+X center** on the plane chip.

Under **Instances** on the left, select **Front wheel** and **Rear wheel**. Look for two copies across the plate, then click the checkmark in the pattern dialog.

If the copies don’t line up with the axles, reopen **Mirror** from **Instances**. Use the X on the plane chip to pick the gold face again.`,
    options: {
      next: 'finished',
      highlight_pos: { tool: 'mirror' },
      highlight_sphere: { x: 0, y: 0.05, z: 0.57, radius: 0.135 },
      on: { type: 'documentChanged', where: hasMirroredWheels },
    },
  }
}

export function finished() {
  return {
    message: '## Congratulations!\nYou’ve given the buggy two matching sides. All four wheels line up on their axles.\n\nClick the **Plugboard icon** in the upper-left corner to exit, then choose **Tutorials**.',
    options: null,
  }
}
