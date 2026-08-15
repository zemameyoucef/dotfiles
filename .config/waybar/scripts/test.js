#!/usr/bin/env node
import si from "systeminformation";

const showCpuTemp = async () => {
  try {
    const data = await si.cpuTemperature();

    console.log(`🔥 CPU Temp: ${data.main?.toFixed(1) ?? "N/A"}°C`);
  } catch (err) {
    console.error("Error:", err);
  }
};

showCpuTemp();

