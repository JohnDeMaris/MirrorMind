# Specification: Subscription Management

## Overview

**Topic of Concern:** Payment and subscription handling via Stripe

**Job to Be Done:** When I want to subscribe to MirrorMind, I want an easy payment process, so I can continue using the service after my trial.

## Context

MirrorMind uses Stripe for subscription management. 14-day free trial, then $9.99/month or $79.99/year. Expired subscriptions get read-only history access.

## Requirements

### Functional Requirements

1. **[REQ-001]** Subscription tiers
   - Trial: 14 days, full features, no payment required
   - Monthly: $9.99/month, full features
   - Annual: $79.99/year (33% savings), full features
   - Expired: Read-only history access

2. **[REQ-002]** Trial management
   - New users start with 14-day trial automatically
   - Track trial_ends_at timestamp
   - Show days remaining in trial (on request or periodically)
   - Gentle reminders as trial ends (day 10, day 13, day 14)

3. **[REQ-003]** Stripe integration
   - Create Stripe customer when user first subscribes
   - Store stripe_customer_id in user record
   - Create Stripe Checkout session for subscription
   - Handle Stripe webhooks for subscription events

4. **[REQ-004]** Payment flow
   - User requests to subscribe (or trial ending)
   - Generate Stripe Checkout URL
   - Send URL via Telegram message
   - User completes payment in browser
   - Webhook confirms subscription
   - User notified of successful subscription

5. **[REQ-005]** Webhook handling
   Handle these Stripe events:
   - `customer.subscription.created` - Mark active
   - `customer.subscription.updated` - Update status/expiry
   - `customer.subscription.deleted` - Mark expired
   - `invoice.payment_failed` - Notify user, grace period

6. **[REQ-006]** Subscription status checks
   - Check status on each user interaction
   - Gate features based on status:
     - trial/active: Full access
     - past_due: Full access with payment reminder
     - expired: Read-only history, upgrade prompts

7. **[REQ-007]** Cancellation
   - Provide link to Stripe Customer Portal
   - User can cancel via portal
   - Access continues until period end
   - No questions asked, 30-day refund policy

8. **[REQ-008]** Subscription status display
   - `/subscription` command shows current status
   - Shows: plan, next billing date, days remaining
   - Provides upgrade/manage links

### Non-Functional Requirements

- **Security:** Stripe webhook signature verification
- **Reliability:** Handle webhook retries gracefully

## User Stories

### Story 1: Subscribe After Trial
**As a** trial user
**I want** to easily subscribe
**So that** I can continue using MirrorMind

**Acceptance Criteria:**
- Given trial ending, when notified, then payment link provided
- Given clicking link, when on Stripe, then can choose monthly/annual
- Given successful payment, when complete, then subscription active immediately

### Story 2: Check Subscription
**As a** user
**I want** to check my subscription status
**So that** I know when I'm billed next

**Acceptance Criteria:**
- Given `/subscription`, when sent, then status displayed
- Given active subscription, when displayed, then shows next billing date
- Given trial, when displayed, then shows days remaining

## Technical Notes

- Use Stripe Checkout for payment (not custom form)
- Stripe Customer Portal for subscription management
- Store minimal payment data locally (status, expiry)

## Out of Scope

- Multiple payment methods
- Coupons/discounts (can add later in Stripe)
- Team/enterprise billing

## Open Questions

- [ ] Grace period for failed payments? (Default: 3 days)
