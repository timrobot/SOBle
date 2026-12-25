#ifndef HOSTSERIAL_H
#define HOSTSERIAL_H

#include <Arduino.h>

#define SMSGBYTES    256
// A message and its CRC-16 as COBS, without the closing 0x00
#define SMAXBYTES    (SMSGBYTES + 2 + (SMSGBYTES + 2) / 254 + 1)
#define STIMEOUTMS   20 // 50Hz

typedef struct {
  uint8_t data[SMSGBYTES];
  int length;
} message_t;

#define STIMEOUT     (message_t *)(-1)

class HostSerial {
private:
#if defined(__MK64FX512__) || defined(__MK66FX1M0__) || defined(__IMXRT1062__)  // Teensy 4.x
  usb_serial_class& ser;
#elif defined(ESP32) || defined(ARDUINO_ARCH_ESP32) || __AVR__
  Stream& ser;
#else
  Serial_& ser;
#endif
  int devid;
  uint32_t _timeout;

  uint8_t readbuf[SMAXBYTES];
  int readptr;
  bool overflow; // the frame being read is too long: skip to its 0x00
  message_t msg;

  uint32_t lastReadTime;

public:
  HostSerial(
#if defined(__MK64FX512__) || defined(__MK66FX1M0__) || defined(__IMXRT1062__)  // Teensy 4.x
  usb_serial_class& ser,
#elif defined(ESP32) || defined(ARDUINO_ARCH_ESP32) || __AVR__
  Stream& ser,
#else
  Serial_& ser,
#endif
    int devid=0,
    int timeout=STIMEOUTMS
  );

  void begin(const int64_t baudrate = 460800, int rxPin = -1, int txPin = -1);
  /**
   * Read message, null if there is nothing, STIMEOUT on timeout
   */
  message_t *readMessage(void);
  /** Send a message, the device id in front. Longer than SMSGBYTES with it: not sent */
  void writeBytes(const void *data, int size);

  void print(char data);
  void print(int data);
  void print(float data);
  void print(const char data[]);
  void println(char data);
  void println(int data);
  void println(float data);
  void println(const char data[]);
};

#endif // HOSTSERIAL_H
