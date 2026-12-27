# Hardware Components

This folder contains the hardware components,
sensor details, circuit diagrams and connections
used in the AI-Enabled Smart Safety Helmet


ESP32 S3 Module
Main microcontroller that collects sensor readings, processes data and controls communication with other modules.
MPU6050 (Accelerometer and Gyroscope)
Measures the worker's acceleration and angular velocity. Its data is used by the TinyML model to detect abnormal movements and possible falls.
FSR (Force Sensitive Resistor) 
Detects whether the worker is wearing the helmet by sensing pressure when the helmet is placed on the head.
MQ-2 Gas Sensor
Detects the presence of combustible gases and smoke in the working environment and helps identify hazardous conditions.
GPS NEO-6M
Module Provides outdoor location coordinates of the worker for tracking and emergency assistance.
LoRa Module (SX1262)
Enables long-range, low-power wireless communication between the helmet unit and the monitoring station.
SOS Push Button Allows the worker to manually send an emergency alert to the monitoring station.
Buzzer 
Produces an audible warning during emergency situations or when hazardous conditions are detected.
LED Indicator
Provides visual indications of helmet status, warnings and emergency alerts.
Battery
Supplies portable power to the helmet's electronic components.
Voltage Regulator / Power Supply Circuit
Provides the required regulated voltage to the electronic modules.
