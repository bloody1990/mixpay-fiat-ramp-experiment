# mixpay-fiat-ramp-experiment

> **Status: KILLED — Q3 2024. Not production, never was.**

Fiat-to-crypto on-ramp experiment. Q4 2023 side project. The idea: merchants' customers could pay with a debit card and we'd convert to crypto behind the scenes, so the merchant gets USDC without the customer needing a crypto wallet.

Partner: **Paybridge** (Netherlands-based card processing company). They got acquired by a larger payment processor in June 2024 and the commercial terms we'd negotiated became void. We killed the project the same month.

---

## Why it's still here

Elena: "Keep it. The EFSA license review in 2023 touched on card processing and we need to show we made a considered decision not to pursue it, not that we tried and abandoned it covertly."

Also: the KYC stub (`src/compliance/kyc-stub.js`) was partially written against Sumsub's test API. When we do the Sumsub integration for self-serve onboarding (RFC-030), the auth flow in that stub is worth looking at.

---

## What was built

- `src/partners/paybridge.js` — Paybridge API client (card tokenization, charge initiation, refunds)
- `src/routes/onramp.js` — Express routes: POST /onramp/quote, POST /onramp/initiate, POST /onramp/callback
- `src/compliance/kyc-stub.js` — **Unfinished** KYC flow using Sumsub test API. Never integrated with the checkout flow.
- `src/config.js` — Environment config (Paybridge sandbox credentials)

There is no database schema for this. We were using the existing MongoDB from the consumer product (already decommissioned). The fiat ramp was never connected to the B2B payments-api.

---

## Why it was killed (reasons beyond the acquisition)

1. **PCI DSS scope** — handling card data, even tokenized, would have dragged us into PCI DSS Level 1 compliance. Elena's estimate: 6 months and €80k+ to get there. Not worth it.
2. **Margin was terrible** — card processing + crypto conversion = 3–4% in combined fees, vs. our 0.7–0.9% for native crypto payments. Merchants would only use it for customers who couldn't pay in crypto — a shrinking population.
3. **Regulatory complexity** — issuing a payment to Paybridge and receiving a crypto conversion back creates a multi-hop that complicates AML/travel rule obligations significantly.

Elena's note in the 2024 Q3 product review: "The fiat ramp was a solution to a problem that is getting smaller. As crypto payment adoption grows, fewer customers need an on-ramp bridge. We'd be building complexity for a declining use case."

---

## If you're looking for Paybridge contacts

Elena has the commercial emails. The technical contacts at Paybridge are likely gone now (they were absorbed into the acquirer's team). Don't cold contact anyone from the old partnership without checking with Elena first — there were NDA provisions.

---

## PCI review materials

The incomplete PCI DSS self-assessment questionnaire is in Google Drive: Legal/Compliance/2023/PCI-SAQ-Draft-incomplete.pdf

Do not share this externally. It documents what we were *not* compliant with at the time of the experiment.
