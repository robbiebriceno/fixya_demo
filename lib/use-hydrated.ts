"use client";

import { useEffect, useState } from "react";

/** Returns true only after the component has mounted on the client.
 *  Used to avoid hydration mismatches with localStorage-backed state. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
