"use client";

import { useEffect, useState } from "react";

// Returns a HH:MM:SS string in given IANA timezone (defaults to Europe/Madrid).
export default function useClock(timezone = "Europe/Madrid") {
  // 1. Iniciamos con un valor estático seguro para el SSR
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    // 2. Establecemos la hora actual inmediatamente tras el montaje en el cliente
    setTime(formatNow(timezone));

    // 3. Iniciamos el intervalo
    const id = setInterval(() => setTime(formatNow(timezone)), 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return time;
}

function formatNow(tz: string) {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      timeZone: tz,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString("es-ES");
  }
}
