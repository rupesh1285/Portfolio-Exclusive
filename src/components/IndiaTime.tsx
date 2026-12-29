"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

export default function IndiaTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "");
  return <span className="tabular-nums">{time ? `${time} in India (IST)` : "India (IST)"}</span>;
}
