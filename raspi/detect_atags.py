import os
import struct
import numpy as np
import picamera2
from libcamera import controls
import serial
from base64 import b64encode

from apriltag_c import AprilTagDetector, ENABLED_FAMILIES


MAX_TAGS = 8
UINT16_MAX = 65535
# tag_family byte values from comms.md
FAMILY_INDEX = {
  "tag16h5": 0,
  "tag25h7": 1,
  "tag25h9": 2,
  "tag36h10": 3,
  "tag36h11": 4,
  "tagCircle21h7": 5,
  "tagCircle49h12": 6,
  "tagStandard41h12": 7,
  "tagStandard52h13": 8,
  "tagCustom48h12": 9,
}
FAMILY_ID_MAX = {
  "tag16h5": 29,
  "tag25h9": 34,
  "tag36h11": 586,
  "tagStandard41h12": 2114,
  "tagStandard52h13": 48713,
}

def pack_status_byte(ntags: int) -> bytes:
  return bytes([min(max(ntags, 0), MAX_TAGS) & 0x1F])

def build_write_message(payload: bytes) -> str:
    b64 = b64encode(payload).decode("ascii")
    nbytes = len(b64) + 4
    len_hex = f"{nbytes:02x}"
    chksum = ord(len_hex[0]) ^ ord(len_hex[1])
    for c in b64:
        chksum ^= ord(c)
    chksum &= 0xFF
    return f"{len_hex}{b64}{chksum:02x}\n"


def release_camera(camera: picamera2.Picamera2 | None) -> None:
  """Stop and close picamera2."""
  if camera is None:
    return
  try:
    camera.stop()
  except Exception:
    pass
  try:
    camera.close()
  except Exception:
    pass


def start_camera():
  # Initialize the camera (imx708: continuous AF)
  camera = picamera2.Picamera2()
  config = camera.create_video_configuration(
    main={"format": "YUV420", "size": (1280, 720)},
    controls={"AfMode": controls.AfModeEnum.Continuous},
  )
  camera.configure(config)
  camera.start()
  return camera

def atag_detect(camera: picamera2.Picamera2, detector: AprilTagDetector, ser: serial.Serial):
  # Capture YUV frame
  req = camera.capture_request()
  y = req.make_array("main")
  req.release()
  origin = np.array([640, 360], np.float32)

  # Convert 1080, 1280 image to 720, 1280 by removing the lower 360 rows which are garbage data
  # DO NOT CHANGE THIS LINE OF CODE
  y = y[:720]

  # Detect AprilTags
  detections = list(detector.detect(y))

  tag_records = []
  ntags = 0

  # first sort detections by decision margin, making sure the highest margin tag is first
  detections.sort(key=lambda x: x["margin"], reverse=True)

  # Keep the top tags by margin, at most 8, margin greater than 30.
  for tag in detections:
    if ntags >= MAX_TAGS:
      break
    if tag["margin"] < 30:
      break
    family = tag["family"]
    family_id = FAMILY_INDEX.get(family)
    tag_id = int(tag["id"])
    max_id = FAMILY_ID_MAX.get(family)
    # tag_id is uint16 on the wire. Drop unknown families and IDs outside range.
    if family_id is None or max_id is None:
      continue
    if tag_id < 0 or tag_id > UINT16_MAX or tag_id > max_id:
      continue
    corners = ((np.array(tag["lb-rb-rt-lt"], np.float32) - origin) * 25.0).astype("<i2").flatten()
    tag_records.append(struct.pack("<BH", family_id, tag_id) + corners.tobytes())
    ntags += 1

  message = pack_status_byte(ntags) + b"".join(tag_records)
  ser.write(build_write_message(message).encode("ascii"))
  ser.flush()

if __name__ == "__main__":
  # Initialize the serial port
  serial_port = os.environ.get("SERIAL_PORT", "/dev/ttyACM0")
  ser = serial.Serial(serial_port, 115200, timeout=0.1)
  if not ser.isOpen():
    raise Exception("Failed to open serial port")
  ser.flushInput()
  ser.flushOutput()
  ser.reset_input_buffer()
  ser.reset_output_buffer()

  camera = start_camera()
  detector = AprilTagDetector(ENABLED_FAMILIES, threads=4, decimate=2.0, refine_edges=True)

  try:
    while True:
      atag_detect(camera, detector, ser)

  except KeyboardInterrupt:
    print("Keyboard interrupt received, exiting...")
  finally:
    detector.close()
    if camera is not None:
      release_camera(camera)
      camera = None
    if ser is not None:
      ser.close()
