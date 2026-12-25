#include "Arduino.h"
#include "HostSerial.h"
#if defined(ESP32) || defined(ARDUINO_ARCH_ESP32) || __AVR__
#include <HardwareSerial.h>
#endif

// Pi heartbeats at 100 ms in stream mode; tag detect can take several hundred ms per frame.
static constexpr uint32_t kPiAliveTimeoutMs = 1000;

/// CRC-16/CCITT-FALSE: polynomial 0x1021, initial value 0xFFFF
static uint16_t crc16(const uint8_t *data, int len) {
  uint16_t crc = 0xFFFF;
  while (len-- > 0) {
    crc ^= (uint16_t)(*data++) << 8;
    for (int bit = 0; bit < 8; bit++) {
      crc = (crc & 0x8000) ? (uint16_t)((crc << 1) ^ 0x1021) : (uint16_t)(crc << 1);
    }
  }
  return crc;
}

/// Encode len bytes, returns the encoded length (no 0x00 in it, nor after it)
static int cobsEncode(const uint8_t *in, int len, uint8_t *out) {
  int code = 0, w = 1;
  for (int r = 0; r < len; r++) {
    if (in[r] != 0) {
      out[w++] = in[r];
    }
    if (in[r] == 0 || w - code == 255) {
      out[code] = (uint8_t)(w - code);
      code = w++;
    }
  }
  out[code] = (uint8_t)(w - code);
  return w;
}

/// Decode len bytes in place, returns the decoded length, -1 if it is not COBS
static int cobsDecode(uint8_t *buf, int len) {
  int r = 0, w = 0;
  while (r < len) {
    const int code = buf[r++];
    if (code == 0 || r + code - 1 > len) {
      return -1;
    }
    for (int i = 1; i < code; i++) {
      buf[w++] = buf[r++];
    }
    if (code < 255 && r < len) {
      buf[w++] = 0;
    }
  }
  return w;
}

/// Messages as COBS frames: COBS(message, CRC-16 little-endian) 0x00, see comms.md
/// Byte formats must be specified beforehand - this includes any calls for RPC or otherwise
/// <param name="ser">the serial interface</param>
/// <param name="devid">the id of this device</param>
/// <param name="header_timeout">the number of milliseconds to wait between each header msg</param>
HostSerial::HostSerial(
#if defined(__MK64FX512__) || defined(__MK66FX1M0__) || defined(__IMXRT1062__)  // Teensy 4.x
  usb_serial_class& ser,
#elif defined(ESP32) || defined(ARDUINO_ARCH_ESP32) || __AVR__
  Stream& ser,
#else
  Serial_& ser,
#endif
  int device_id, int timeout) :
    ser(ser), devid(device_id), _timeout((uint32_t)timeout),
    readptr(0), overflow(false), lastReadTime(0) {
}

void HostSerial::begin(const int64_t baudrate, int rxPin, int txPin) {
  #if defined(__MK64FX512__) || defined(__MK66FX1M0__) || defined(__IMXRT1062__)  // Teensy 4.x
  ser.begin(baudrate);
  #elif defined(ESP32) || defined(ARDUINO_ARCH_ESP32)
  #if ARDUINO_USB_CDC_ON_BOOT
  if (&ser == (Stream *)&Serial) {
    Serial.begin((uint32_t)baudrate);
    lastReadTime = millis();
    return;
  }
  #endif
  if (rxPin >= 0 && txPin >= 0) {
    static_cast<HardwareSerial &>(ser).begin(baudrate, SERIAL_8N1, rxPin, txPin);
  } else {
    static_cast<HardwareSerial &>(ser).begin(baudrate);
  }
  static_cast<HardwareSerial &>(ser).setTimeout(0);
  #elif __AVR__
  static_cast<HardwareSerial &>(ser).begin(baudrate);
  #else
  ser.begin(baudrate);
  #endif
  lastReadTime = millis();
}

message_t *HostSerial::readMessage(void) {
  const uint32_t msec = millis();

  // Only what has arrived (never call readBytes - it can wait on timeout)
  while (ser.available() > 0) {
    const uint8_t c = (uint8_t)ser.read();
    if (c != 0) {
      if (readptr < (int)sizeof(readbuf)) {
        readbuf[readptr++] = c;
      } else {
        overflow = true; // a floating RX with no Pi, or a lost 0x00
      }
      continue;
    }

    // End of a frame. One that is cut, garbled or too long is dropped
    const int length = overflow ? -1 : cobsDecode(readbuf, readptr) - 2;
    readptr = 0;
    overflow = false;
    if (length < 0 || length > (int)sizeof(msg.data) ||
        crc16(readbuf, length) != (uint16_t)(readbuf[length] | (readbuf[length + 1] << 8))) {
      continue;
    }
    lastReadTime = msec;
    if (length > 0) { // an empty message only says the host is alive
      memcpy(msg.data, readbuf, length);
      msg.length = length;
      return &msg;
    }
  }

  // safety turn off command
  return (msec - lastReadTime) >= kPiAliveTimeoutMs ? STIMEOUT : nullptr;
}

void HostSerial::writeBytes(const void *data, int len) {
  uint8_t message[SMSGBYTES + 2];
  uint8_t frame[SMAXBYTES + 1];
  if (len < 0 || len + 1 > SMSGBYTES) {
    return;
  }
  message[0] = (uint8_t)devid;
  memcpy(&message[1], data, len);
  len++;
  const uint16_t crc = crc16(message, len);
  message[len++] = (uint8_t)(crc & 0xFF);
  message[len++] = (uint8_t)(crc >> 8);

  len = cobsEncode(message, len, frame);
  frame[len++] = 0;
  ser.write(frame, len);
  ser.flush();
}

void HostSerial::print(char data) { ser.print(data); }
void HostSerial::print(int data) { ser.print(data); }
void HostSerial::print(float data) { ser.print(data); }
void HostSerial::print(const char data[]) { ser.print(data); }
void HostSerial::println(char data) { ser.println(data); }
void HostSerial::println(int data) { ser.println(data); }
void HostSerial::println(float data) { ser.println(data); }
void HostSerial::println(const char data[]) { ser.println(data); }