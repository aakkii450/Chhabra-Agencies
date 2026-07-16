"use client";

import { MapPin, Store, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextInput } from "@/components/ui/Field";
import { CUSTOMER_TYPES, INDIAN_STATES } from "@/lib/constants";
import { getRule, summarise } from "@/lib/serviceability";
import { isValidPin } from "@/lib/utils";
import { useStore } from "@/store/StoreProvider";
import type { CustomerType, FulfilmentMode, LocationSelection } from "@/lib/types";
import { cn } from "@/lib/utils";

export function LocationModal() {
  const { location, locationModalOpen, closeLocationModal, setLocation, cart, clearCart, notify } =
    useStore();

  const [stateCode, setStateCode] = useState(location?.stateCode ?? "");
  const [district, setDistrict] = useState(location?.district ?? "");
  const [pin, setPin] = useState(location?.pin ?? "");
  const [fulfilment, setFulfilment] = useState<FulfilmentMode>(location?.fulfilment ?? "pickup");
  const [customerType, setCustomerType] = useState<CustomerType>(
    location?.customerType ?? "retail",
  );
  const [pinError, setPinError] = useState<string | undefined>();

  const preview = useMemo(() => {
    if (!stateCode) return null;
    return summarise({
      stateCode,
      stateName: getRule(stateCode).stateName,
      district: district || "—",
      pin,
      fulfilment,
      customerType,
    });
  }, [stateCode, district, pin, fulfilment, customerType]);

  function apply() {
    if (!stateCode || !district.trim()) return;
    if (!isValidPin(pin)) {
      setPinError("Enter a valid 6-digit PIN code.");
      return;
    }
    setPinError(undefined);
    const next: LocationSelection = {
      stateCode,
      stateName: getRule(stateCode).stateName,
      district: district.trim(),
      pin,
      fulfilment,
      customerType,
    };
    const stateChanged = location && location.stateCode !== next.stateCode;
    if (stateChanged && cart.length > 0) {
      const ok = window.confirm(
        "Changing your state affects serviceability and pricing rules. Items in your cart may no longer be available — your cart will be cleared. Continue?",
      );
      if (!ok) return;
      clearCart();
      notify("Cart cleared due to location change");
    }
    setLocation(next);
    notify(`Showing availability for ${next.district}, ${next.stateName}`);
  }

  return (
    <Modal
      open={locationModalOpen}
      onClose={closeLocationModal}
      title="Where should we serve you?"
      size="lg"
      dismissable={Boolean(location)}
    >
      <p className="mb-5 text-sm text-muted">
        Fireworks are regulated products — availability, pickup, transport and checkout options
        depend on your location and buyer type. We never promise delivery where it isn&apos;t
        legally serviceable.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectInput
          label="State"
          required
          value={stateCode}
          onChange={(e) => setStateCode(e.target.value)}
        >
          <option value="" disabled>
            Select your state
          </option>
          {INDIAN_STATES.map((s) => (
            <option key={s.code} value={s.code}>
              {s.name}
            </option>
          ))}
        </SelectInput>

        <TextInput
          label="City / District"
          required
          placeholder="e.g. Rudrapur"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        />

        <TextInput
          label="PIN Code"
          required
          inputMode="numeric"
          maxLength={6}
          placeholder="6-digit PIN"
          value={pin}
          error={pinError}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
        />

        <SelectInput
          label="I am a"
          required
          value={customerType}
          onChange={(e) => setCustomerType(e.target.value as CustomerType)}
        >
          {CUSTOMER_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label} — {t.hint}
            </option>
          ))}
        </SelectInput>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted">
          How will you receive your order?
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <FulfilmentCard
            active={fulfilment === "pickup"}
            onClick={() => setFulfilment("pickup")}
            icon={<Store size={18} aria-hidden />}
            title="Retail Pickup"
            detail="Collect from our Gadarpur godown"
          />
          <FulfilmentCard
            active={fulfilment === "delivery"}
            onClick={() => setFulfilment("delivery")}
            icon={<Truck size={18} aria-hidden />}
            title="Wholesale Delivery"
            detail="Dispatch via approved transporter"
          />
        </div>
      </fieldset>

      {preview && (
        <div
          className={cn(
            "mt-5 rounded-xl border px-4 py-3 text-sm",
            preview.checkoutEnabled
              ? "border-success/40 bg-success/10 text-success"
              : "border-warning/40 bg-warning/10 text-warning",
          )}
          role="status"
        >
          <p className="flex items-start gap-2">
            <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden />
            {preview.headline}
          </p>
          {preview.minOrder > 0 && (
            <p className="mt-1 pl-6 text-xs opacity-90">
              Minimum order for your buyer type: ₹{preview.minOrder.toLocaleString("en-IN")} •{" "}
              {preview.freightNote}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex justify-end gap-3">
        {location && (
          <Button variant="ghost" onClick={closeLocationModal}>
            Cancel
          </Button>
        )}
        <Button onClick={apply} disabled={!stateCode || !district.trim() || pin.length !== 6}>
          Confirm Location
        </Button>
      </div>
    </Modal>
  );
}

function FulfilmentCard({
  active,
  onClick,
  icon,
  title,
  detail,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
        active
          ? "border-ember bg-ember/10 text-cream"
          : "border-line bg-charcoal text-cream-dim hover:border-muted",
      )}
    >
      <span className={cn("mt-0.5", active ? "text-ember" : "text-muted")}>{icon}</span>
      <span>
        <span className="block text-sm font-bold">{title}</span>
        <span className="block text-xs text-muted">{detail}</span>
      </span>
    </button>
  );
}
