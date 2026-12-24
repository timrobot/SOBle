"""ctypes wrapper around libapriltag with several families on one detector."""

from __future__ import annotations

import ctypes
import ctypes.util
from ctypes import (
    POINTER,
    c_bool,
    c_char_p,
    c_double,
    c_float,
    c_int,
    c_int32,
    c_size_t,
    c_uint8,
    c_uint32,
    c_uint64,
    c_void_p,
)

import numpy as np

# Families enabled on the Pi, in the comms.md tag_family order.
ENABLED_FAMILIES = (
    "tag16h5",
    "tag25h9",
    "tag36h11",
    "tagStandard41h12",
    "tagStandard52h13",
)

FAMILY_CREATE = {
    "tag16h5": "tag16h5_create",
    "tag25h9": "tag25h9_create",
    "tag36h11": "tag36h11_create",
    "tagStandard41h12": "tagStandard41h12_create",
    "tagStandard52h13": "tagStandard52h13_create",
}
FAMILY_DESTROY = {
    "tag16h5": "tag16h5_destroy",
    "tag25h9": "tag25h9_destroy",
    "tag36h11": "tag36h11_destroy",
    "tagStandard41h12": "tagStandard41h12_destroy",
    "tagStandard52h13": "tagStandard52h13_destroy",
}


class _ImageU8(ctypes.Structure):
    _fields_ = [
        ("width", c_int32),
        ("height", c_int32),
        ("stride", c_int32),
        ("buf", POINTER(c_uint8)),
    ]


class _ZArray(ctypes.Structure):
    _fields_ = [
        ("el_sz", c_size_t),
        ("size", c_int),
        ("alloc", c_int),
        ("data", c_void_p),
    ]


class _ApriltagFamily(ctypes.Structure):
    _fields_ = [
        ("ncodes", c_uint32),
        ("codes", POINTER(c_uint64)),
        ("width_at_border", c_int),
        ("total_width", c_int),
        ("reversed_border", c_bool),
        ("nbits", c_uint32),
        ("bit_x", POINTER(c_uint32)),
        ("bit_y", POINTER(c_uint32)),
        ("h", c_uint32),
        ("name", c_char_p),
        ("impl", c_void_p),
    ]


class _ApriltagDetector(ctypes.Structure):
    # Public prefix of apriltag_detector_t. Later fields are unused here.
    _fields_ = [
        ("nthreads", c_int),
        ("quad_decimate", c_float),
        ("quad_sigma", c_float),
        ("refine_edges", c_bool),
        ("decode_sharpening", c_double),
        ("debug", c_bool),
    ]


class _ApriltagDetection(ctypes.Structure):
    _fields_ = [
        ("family", POINTER(_ApriltagFamily)),
        ("id", c_int),
        ("hamming", c_int),
        ("decision_margin", c_float),
        ("H", c_void_p),
        ("c", c_double * 2),
        ("p", (c_double * 2) * 4),
    ]


def _load_libapriltag() -> ctypes.CDLL:
    candidates = []
    found = ctypes.util.find_library("apriltag")
    if found:
        candidates.append(found)
    candidates.extend(("libapriltag.so.3", "libapriltag.so"))
    errors = []
    for name in candidates:
        try:
            return ctypes.CDLL(name)
        except OSError as exc:
            errors.append(f"{name}: {exc}")
    raise RuntimeError(
        "libapriltag not found. Install libapriltag3 / libapriltag3t64. "
        + "; ".join(errors)
    )


class AprilTagDetector:
    """One C detector with several families added through the AprilTag C API."""

    def __init__(
        self,
        families: tuple[str, ...] = ENABLED_FAMILIES,
        *,
        threads: int = 4,
        decimate: float = 2.0,
        refine_edges: bool = True,
        maxhamming: int = 1,
    ) -> None:
        unknown = [name for name in families if name not in FAMILY_CREATE]
        if unknown:
            raise ValueError(f"Unsupported tag families: {unknown}")
        if not families:
            raise ValueError("At least one tag family is required")

        self._lib = _load_libapriltag()
        self._bind()
        self._families: list[tuple[str, ctypes.c_void_p]] = []
        self._td = self._lib.apriltag_detector_create()
        if not self._td:
            raise RuntimeError("apriltag_detector_create() failed")

        detector = ctypes.cast(self._td, POINTER(_ApriltagDetector)).contents
        detector.nthreads = int(threads)
        detector.quad_decimate = float(decimate)
        detector.refine_edges = bool(refine_edges)

        try:
            for name in families:
                ctypes.set_errno(0)
                family = getattr(self._lib, FAMILY_CREATE[name])()
                if not family:
                    raise RuntimeError(f"{FAMILY_CREATE[name]}() failed")
                self._families.append((name, family))
                self._lib.apriltag_detector_add_family_bits(
                    self._td, family, int(maxhamming)
                )
                err = ctypes.get_errno()
                if err != 0:
                    raise RuntimeError(
                        f"apriltag_detector_add_family_bits({name}) failed, errno={err}"
                    )
        except Exception:
            self.close()
            raise

    def _bind(self) -> None:
        lib = self._lib
        lib.apriltag_detector_create.restype = c_void_p
        lib.apriltag_detector_create.argtypes = []
        lib.apriltag_detector_destroy.restype = None
        lib.apriltag_detector_destroy.argtypes = [c_void_p]
        lib.apriltag_detector_add_family_bits.restype = None
        lib.apriltag_detector_add_family_bits.argtypes = [c_void_p, c_void_p, c_int]
        lib.apriltag_detector_detect.restype = POINTER(_ZArray)
        lib.apriltag_detector_detect.argtypes = [c_void_p, POINTER(_ImageU8)]
        lib.apriltag_detections_destroy.restype = None
        lib.apriltag_detections_destroy.argtypes = [POINTER(_ZArray)]
        for name in FAMILY_CREATE:
            create = getattr(lib, FAMILY_CREATE[name])
            create.restype = c_void_p
            create.argtypes = []
            destroy = getattr(lib, FAMILY_DESTROY[name])
            destroy.restype = None
            destroy.argtypes = [c_void_p]

    def detect(self, image: np.ndarray) -> list[dict]:
        if image.ndim != 2:
            raise ValueError(f"AprilTag image must be 2-D grayscale, got shape {image.shape}")
        if image.dtype != np.uint8:
            raise ValueError(f"AprilTag image must be uint8, got {image.dtype}")
        if image.strides[1] != 1:
            image = np.ascontiguousarray(image)

        buf = image.ctypes.data_as(POINTER(c_uint8))
        frame = _ImageU8(
            width=int(image.shape[1]),
            height=int(image.shape[0]),
            stride=int(image.strides[0]),
            buf=buf,
        )
        detections = self._lib.apriltag_detector_detect(self._td, ctypes.byref(frame))
        if not detections:
            raise RuntimeError("apriltag_detector_detect() failed")

        out: list[dict] = []
        try:
            count = int(detections.contents.size)
            raw = detections.contents.data
            if count > 0 and not raw:
                raise RuntimeError("AprilTag detection array is empty")
            pointers = (c_void_p * count).from_address(raw) if count else ()
            for ptr in pointers:
                det = ctypes.cast(ptr, POINTER(_ApriltagDetection)).contents
                family_name = det.family.contents.name.decode("ascii")
                corners = np.array(
                    [[det.p[j][0], det.p[j][1]] for j in range(4)],
                    dtype=np.float64,
                )
                out.append(
                    {
                        "family": family_name,
                        "id": int(det.id),
                        "hamming": int(det.hamming),
                        "margin": float(det.decision_margin),
                        "center": (float(det.c[0]), float(det.c[1])),
                        "lb-rb-rt-lt": corners,
                    }
                )
        finally:
            self._lib.apriltag_detections_destroy(detections)
        return out

    def close(self) -> None:
        if getattr(self, "_td", None):
            self._lib.apriltag_detector_destroy(self._td)
            self._td = None
        for name, family in getattr(self, "_families", []):
            getattr(self._lib, FAMILY_DESTROY[name])(family)
        self._families = []

    def __del__(self) -> None:
        try:
            self.close()
        except Exception:
            pass
