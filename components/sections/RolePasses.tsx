"use client";

import { useRef } from "react";
import Image from "next/image";
import { outside } from "@/content/content";
import { useSeen } from "@/lib/useSeen";

/** Roles as event passes on lanyards of different lengths. They swing once when they come into view, and again on hover. */
export function RolePasses() {
  const ref = useRef<HTMLUListElement>(null);
  const seen = useSeen(ref);

  return (
    <ul ref={ref} className="passes" data-seen={seen || undefined}>
      {outside.roles.items.map(({ org, role, foot, logo, now }) => (
        <li key={org} className="pass-hang">
          <div className="pass-swing">
            <span className="pass-strap" aria-hidden="true" />
            <div className="pass" data-now={now || undefined}>
              <span className="pass-slot" aria-hidden="true" />
              <div className="pass-logo" aria-hidden="true">
                <Image src={`/logos/${logo}`} alt="" fill sizes="240px" />
              </div>
              <h4 className="pass-org">{org}</h4>
              <p className="pass-role">{role}</p>
              <p className="pass-foot label">{foot}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
