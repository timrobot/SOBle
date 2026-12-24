#!/usr/bin/env python3
"""Scan the STS bus for live servo IDs and drive those motors to 2048."""

from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

import serial

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from soble.sts_protocol import (  # noqa: E402
    STS_BAUDRATE,
    STS_CENTER_RAW,
    STS_MAX_MOTOR_ID,
    STS_MIN_MOTOR_ID,
    scan_sts_motor_ids,
    sts_read_present_position,
    sts_set_position_mode,
    sts_sync_enable_torque,
    sts_sync_write_positions,
)

SCAN_TIMEOUT_S = 0.02
SETTLE_TIMEOUT_S = 5.0
SETTLE_TOLERANCE = 20
POLL_INTERVAL_S = 0.05


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Find every STS servo on the bus and drive the ones that exist to 2048."
        )
    )
    parser.add_argument(
        "--comport",
        "-c",
        help="Serial port",
        default="/dev/tty.usbmodem575E0032081",
    )
    parser.add_argument(
        "--min-id",
        type=int,
        default=STS_MIN_MOTOR_ID,
        help=f"First ID to probe (default {STS_MIN_MOTOR_ID})",
    )
    parser.add_argument(
        "--max-id",
        type=int,
        default=STS_MAX_MOTOR_ID,
        help=f"Last ID to probe (default {STS_MAX_MOTOR_ID})",
    )
    return parser.parse_args()


def wait_until_centered(ser: serial.Serial, ids: list[int]) -> dict[int, int | None]:
    deadline = time.monotonic() + SETTLE_TIMEOUT_S
    latest: dict[int, int | None] = {motor_id: None for motor_id in ids}
    while time.monotonic() < deadline:
        latest = {
            motor_id: sts_read_present_position(ser, motor_id) for motor_id in ids
        }
        if all(
            pos is not None and abs(pos - STS_CENTER_RAW) <= SETTLE_TOLERANCE
            for pos in latest.values()
        ):
            return latest
        time.sleep(POLL_INTERVAL_S)
    return latest


def main() -> int:
    args = parse_args()
    if not (
        STS_MIN_MOTOR_ID <= args.min_id <= args.max_id <= STS_MAX_MOTOR_ID
    ):
        print(
            f"ID range must be within {STS_MIN_MOTOR_ID}..{STS_MAX_MOTOR_ID}, "
            f"got {args.min_id}..{args.max_id}.",
            file=sys.stderr,
        )
        return 1

    print(
        "This will move every servo that answers on the bus to 2048. "
        "Keep hands clear of the arm and wheels."
    )

    try:
        ser = serial.Serial(args.comport, STS_BAUDRATE, timeout=SCAN_TIMEOUT_S)
    except serial.SerialException as exc:
        print(f"Could not open {args.comport}: {exc}", file=sys.stderr)
        return 1

    try:
        print(f"Connected to {args.comport} at {STS_BAUDRATE} baud.")
        print(f"Scanning IDs {args.min_id}..{args.max_id}...")
        found = scan_sts_motor_ids(ser, min_id=args.min_id, max_id=args.max_id)
        if not found:
            print("No servos answered.")
            return 1

        print(f"Found {len(found)} servo(s):")
        for motor_id, position in found.items():
            print(f"  ID {motor_id}: {position}")

        ids = list(found)
        print(f"Driving IDs {ids} to {STS_CENTER_RAW}...")
        sts_set_position_mode(ser, ids)
        sts_sync_enable_torque(ser, ids, True)
        time.sleep(0.02)
        sts_sync_write_positions(ser, ids, [STS_CENTER_RAW] * len(ids))
        settled = wait_until_centered(ser, ids)
        sts_sync_enable_torque(ser, ids, False)

        failed = False
        print("After move:")
        for motor_id in ids:
            position = settled[motor_id]
            if position is None:
                print(f"  ID {motor_id}: no reply")
                failed = True
            elif abs(position - STS_CENTER_RAW) > SETTLE_TOLERANCE:
                print(f"  ID {motor_id}: {position} (not at {STS_CENTER_RAW})")
                failed = True
            else:
                print(f"  ID {motor_id}: {position}")

        if failed:
            print("Some servos did not reach 2048.")
            return 1

        print(
            f"Done. Servos are at {STS_CENTER_RAW} and torque is released. "
            "This is a mid-travel pose, not an EEPROM zero."
        )
        return 0
    finally:
        ser.close()


if __name__ == "__main__":
    raise SystemExit(main())
