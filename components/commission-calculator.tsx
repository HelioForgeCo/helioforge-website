"use client";

import { useId, useState } from "react";
import { estimateCommission } from "../lib/commission";

const rupees = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

export function CommissionCalculator({ rate }: { rate: number }) {
  const id = useId();
  const [orders, setOrders] = useState("300");
  const [average, setAverage] = useState("3500");
  const [shipping, setShipping] = useState("250");
  const [success, setSuccess] = useState(80);

  const { placed, value, delivery, valid, completed, merchandise, commission, excludedShipping } =
    estimateCommission(orders, average, shipping, success, rate);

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
              aria-invalid={placed === null}
              aria-describedby={placed === null ? `${id}-orders-error` : `${id}-orders-hint`}
            />
          </div>
          {placed === null && (
            <span className="field__error" id={`${id}-orders-error`}>
              Enter a whole number from 0 to 1,000,000.
            </span>
          )}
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
              inputMode="decimal"
              value={average}
              onChange={(event) => setAverage(event.target.value)}
              aria-invalid={value === null}
              aria-describedby={value === null ? `${id}-average-error` : `${id}-average-hint`}
            />
          </div>
          {value === null && (
            <span className="field__error" id={`${id}-average-error`}>
              Enter Rs 0 to 10,000,000 with up to two decimal places.
            </span>
          )}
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
              inputMode="decimal"
              value={shipping}
              onChange={(event) => setShipping(event.target.value)}
              aria-invalid={delivery === null}
              aria-describedby={delivery === null ? `${id}-shipping-error` : `${id}-shipping-hint`}
            />
          </div>
          {delivery === null && (
            <span className="field__error" id={`${id}-shipping-error`}>
              Enter Rs 0 to 100,000 with up to two decimal places.
            </span>
          )}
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
        <span className="calc__label">Estimated monthly commission</span>
        {valid ? (
          <>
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
                <dt>
                  Orders not completed ({rupees.format(Math.max((placed ?? 0) - completed, 0))})
                </dt>
                <dd>Rs 0</dd>
              </div>
              <div>
                <dt>Setup and monthly fees</dt>
                <dd>Rs 0</dd>
              </div>
            </dl>
          </>
        ) : (
          <p>Check the highlighted fields to see your estimate.</p>
        )}
      </div>
    </div>
  );
}
