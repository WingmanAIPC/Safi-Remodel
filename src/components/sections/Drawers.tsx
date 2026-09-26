"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { EventInquiryForm } from "@/components/forms/EventInquiryForm";
import { Drawer } from "@/components/ui/Drawer";
import { onOpenDrawer, openDrawer, type DrawerId } from "@/lib/events";

export function Drawers() {
  const [active, setActive] = useState<DrawerId | null>(null);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => onOpenDrawer(setActive), []);

  return (
    <Drawer
      open={active === "event-inquiry"}
      onClose={close}
      eyebrow="Private events"
      title={
        <>
          Plan your <em>party</em>
        </>
      }
    >
      <EventInquiryForm />
    </Drawer>
  );
}

export function DrawerButton({ id, className, children }: { id: DrawerId; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openDrawer(id)}>
      {children}
    </button>
  );
}
