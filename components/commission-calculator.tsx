"use client";

import { useId, useState } from "react";

const rupees = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

function toNumber(value: string, max: number) {
  const parsed = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), max) : 0;
}

export function CommissionCalculator({ rate }: { rate: number }) {
  const id = useId();
  const [orders, setOrders] = useState("300");
  const [average, setAverage] = useState("3500");
  const [shipping, setShipping] = useState("250");
  const [success, setSuccess] = useState(80);

  const placed = toNumber(orders, 1_000_000);
  const value = toNumber(average, 10_000_000);
  const delivery = toNumber(shipping, 100_000);
  const completed = Math.round((placed * success) / 100);
  const merchandise = completed * value;
  const commission = merchandise * rate;
  const excludedShipping = completed * delivery;

  return (
    <div className="calc">
      <div className="calc__inputs">
        <div className="field">
          <label htmlFor={`${id}-orders`}>Orders placed per month</label>
          <div className="field__control">
            <input
              id={`${id}-orders`}
              inputMode="numeric"
              value={orders}
              onChange={(event) => setOrders(event.target.value)}
              aria-describedby={`${id}-orders-hint`}
            />
          </div>
          <span id={`${id}-orders-hint`} className="field__hint">
            Every order, including ones that may be cancelled or returned.
          </span>
        </div>
        <div className="field">
          <label htmlFor={`${id}-average`}>Average merchandise value per order</label>
          <div className="field__control">
            <span aria-hidden="true">Rs</span>
            <input
              id={`${id}-average`}
              inputMode="numeric"
              value={average}
              onChange={(event) => setAverage(event.target.value)}
              aria-describedby={`${id}-average-hint`}
            />
          </div>
          <span id={`${id}-average-hint`} className="field__hint">
            Price of the goods after discounts, in rupees.
          </span>
        </div>
        <div className="field">
          <label htmlFor={`${id}-shipping`}>Shipping charged per order</label>
          <div className="field__control">
            <span aria-hidden="true">Rs</span>
            <input
              id={`${id}-shipping`}
              inputMode="numeric"
              value={shipping}
              onChange={(event) => setShipping(event.target.value)}
              aria-describedby={`${id}-shipping-hint`}
            />
          </div>
          <span id={`${id}-shipping-hint`} className="field__hint">
            Never part of the commission. Shown so you can see what is excluded.
          </span>
        </div>
        <div className="field">
          <div className="range-row">
            <label htmlFor={`${id}-success`}>Delivered and paid</label>
            <output htmlFor={`${id}-success`}>{success}%</output>
          </div>
          <input
            id={`${id}-success`}
            className="range"
            type="range"
            min={0}
            max={100}
            step={5}
            value={success}
            onChange={(event) => setSuccess(Number(event.target.value))}
            aria-valuetext={`${success} percent of orders delivered and paid`}
          />
          <span className="field__hint">
            Cancelled, refused and returned COD orders are not charged.
          </span>
        </div>
      </div>
      <div className="calc__result" aria-live="polite">
        <span className="calc__label">Your commission this month</span>
        <strong className="calc__fee">Rs {rupees.format(commission)}</strong>
        <dl className="calc__rows">
          <div>
            <dt>Delivered and paid orders</dt>
            <dd>{rupees.format(completed)}</dd>
          </div>
          <div>
            <dt>Merchandise value</dt>
            <dd>Rs {rupees.format(merchandise)}</dd>
          </div>
          <div>
            <dt>Shipping (excluded)</dt>
            <dd>Rs {rupees.format(excludedShipping)}</dd>
          </div>
          <div>
            <dt>Orders not completed ({rupees.format(Math.max(placed - completed, 0))})</dt>
            <dd>Rs 0</dd>
          </div>
          <div>
            <dt>Setup and monthly fees</dt>
            <dd>Rs 0</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
