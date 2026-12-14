# AI-Enabled Smart Safety Helmet for Industrial & Construction Workers

## Project Overview
This project aims to improve the safety of industrial and construction workers using Artificial Intelligence, TinyML, sensors and wireless communication.

The smart helmet monitors worker safety, detects falls, identifies hazardous gas conditions and sends emergency alerts to a monitoring station.

## Objectives
- Helmet-wearing detection using an FSR pressure sensor.
- Fall detection using MPU6050 and TinyML.
- Hazardous gas detection using MQ-2.
- Emergency alerts using an SOS push button.
- Outdoor and indoor location tracking using GPS and BLE.
- Wireless data transmission using LoRa.
- Real-time monitoring through a Streamlit dashboard.

## Hardware Components
- ESP32 Development Board
- FSR Pressure Sensor
- MPU6050
- MQ-2 Gas Sensor
- NEO-6M GPS Module
- SX1262 LoRa Module
- BLE Beacon
- SOS Push Button
- Buzzer and LED

## Software and Technologies
- Arduino IDE
- Python
- Edge Impulse
- TinyML
- Streamlit

## Working Principle
The sensors collect information about the worker and surrounding environment. The ESP32 processes the sensor data and uses a TinyML model to detect falls. LoRa communication transfers the information to a monitoring station, where a Streamlit dashboard displays the worker's status and emergency alerts.

## Team Members
- Swetha
- Adithya
- Gopika
- Haneen

## Project Status
Under Development.
