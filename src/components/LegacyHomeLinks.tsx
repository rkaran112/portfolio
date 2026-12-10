"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const oldSections: Record<string, string> = {
  "#projects": "/archive#projects",
  "#background": "/archive#background",
  "#demos": "/demos",
};

export function LegacyHomeLinks() {
  const router = useRouter();
  useEffect(() => {
    function followOldLink() {
      const destination = oldSections[window.location.hash];
      if (destination) router.replace(destination);
    }
    followOldLink();
    window.addEventListener("hashchange", followOldLink);
    return () => window.removeEventListener("hashchange", followOldLink);
  }, [router]);
  return null;
}
