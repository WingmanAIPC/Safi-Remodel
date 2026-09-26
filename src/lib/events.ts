import type { WineStyle } from "./menu";

export type DrawerId = "event-inquiry";
export type MenuTab = "food" | "drinks" | "bottles";

const DRAWER_EVENT = "safi:drawer";
const MENU_EVENT = "safi:menu";
const CONTACT_EVENT = "safi:contact";

export type ContactReason = "general" | "press" | "jobs";

export function openDrawer(id: DrawerId) {
  window.dispatchEvent(new CustomEvent<DrawerId>(DRAWER_EVENT, { detail: id }));
}

export function onOpenDrawer(handler: (id: DrawerId) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<DrawerId>).detail);
  window.addEventListener(DRAWER_EVENT, listener);
  return () => window.removeEventListener(DRAWER_EVENT, listener);
}

export type MenuRequest = { tab: MenuTab; style?: WineStyle | "all" };

export function showMenu(request: MenuRequest) {
  window.dispatchEvent(new CustomEvent<MenuRequest>(MENU_EVENT, { detail: request }));
}

export function onShowMenu(handler: (request: MenuRequest) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<MenuRequest>).detail);
  window.addEventListener(MENU_EVENT, listener);
  return () => window.removeEventListener(MENU_EVENT, listener);
}

export function setContactReason(reason: ContactReason) {
  window.dispatchEvent(new CustomEvent<ContactReason>(CONTACT_EVENT, { detail: reason }));
}

export function onContactReason(handler: (reason: ContactReason) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<ContactReason>).detail);
  window.addEventListener(CONTACT_EVENT, listener);
  return () => window.removeEventListener(CONTACT_EVENT, listener);
}
