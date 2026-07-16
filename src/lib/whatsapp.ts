/**
 * WhatsApp deep-link builders with pre-filled messages.
 * The number comes from NEXT_PUBLIC_WHATSAPP_NUMBER (placeholder until
 * Chhabra Agencies configures the real business number).
 */

import { BUSINESS, SITE } from "@/lib/constants";
import type { LocationSelection } from "@/lib/types";
import { customerTypeLabel } from "@/lib/serviceability";

export function waLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

function locationSuffix(location?: LocationSelection | null): string {
  if (!location) return "";
  return `\nLocation: ${location.district}, ${location.stateName} - ${location.pin}\nBuyer type: ${customerTypeLabel(location.customerType)}`;
}

export function productEnquiry(opts: {
  name: string;
  sku: string;
  quantity: number;
  packLabel: string;
  url: string;
  location?: LocationSelection | null;
}): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI want to enquire about:\n\nProduct: ${opts.name}\nSKU: ${opts.sku}\nQuantity: ${opts.quantity} × ${opts.packLabel}\nPage: ${opts.url}${locationSuffix(opts.location)}\n\nPlease share price and availability.`,
  );
}

export function wholesaleAssistance(location?: LocationSelection | null): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI want help with a wholesale account / bulk purchase.${locationSuffix(location)}\n\nPlease connect me with the wholesale team.`,
  );
}

export function priceListRequest(location?: LocationSelection | null): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nPlease share your latest wholesale price list.${locationSuffix(location)}`,
  );
}

export function cartAssistance(itemCount: number, location?: LocationSelection | null): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI need help completing my order (${itemCount} item${itemCount === 1 ? "" : "s"} in cart) on ${SITE.url}.${locationSuffix(location)}`,
  );
}

export function orderStatus(orderNumber: string): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nPlease share the status of my order ${orderNumber}.`,
  );
}

export function paymentConfirmation(orderNumber: string): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI have made the payment for order ${orderNumber}. Sharing the payment confirmation here.`,
  );
}

export function diwaliBooking(location?: LocationSelection | null): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI want to make a Diwali advance booking.${locationSuffix(location)}\n\nPlease share available combos and booking terms.`,
  );
}

export function weddingEnquiry(location?: LocationSelection | null): string {
  return waLink(
    `Namaste Chhabra Agencies 🙏\nI am planning wedding/event fireworks and need a package suggestion.${locationSuffix(location)}`,
  );
}

export function generalHello(): string {
  return waLink(`Namaste Chhabra Agencies 🙏\nI have a question about your fireworks range.`);
}
