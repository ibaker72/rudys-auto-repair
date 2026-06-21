import "server-only";
import { env, hasAutoFiveStar } from "@/lib/env";
import type { Customer, RepairOrder, ReviewRequest } from "@/lib/types";

/**
 * AutoFiveStar reputation-management integration (stub).
 *
 * All functions no-op gracefully unless AUTOFIVESTAR_API_KEY and
 * AUTOFIVESTAR_API_URL are set, so the platform never depends on this service.
 * When credentials are added, fill in the fetch calls against the real API.
 */

interface IntegrationResult<T = unknown> {
  ok: boolean;
  active: boolean;
  data?: T;
  error?: string;
}

async function call<T>(path: string, init?: RequestInit): Promise<IntegrationResult<T>> {
  if (!hasAutoFiveStar) return { ok: true, active: false };
  try {
    const res = await fetch(`${env.autofivestarApiUrl}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.autofivestarApiKey}`,
        ...(init?.headers || {}),
      },
    });
    if (!res.ok) return { ok: false, active: true, error: `HTTP ${res.status}` };
    return { ok: true, active: true, data: (await res.json()) as T };
  } catch (e) {
    return { ok: false, active: true, error: e instanceof Error ? e.message : "unknown" };
  }
}

/** Push a customer record after a completed repair so it can be enrolled. */
export async function syncCustomerAfterCompletedRepair(
  customer: Customer,
  repairOrder: RepairOrder
): Promise<IntegrationResult> {
  return call("/customers/sync", {
    method: "POST",
    body: JSON.stringify({
      externalId: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      lastServiceDate: repairOrder.completedAt,
      lastRoNumber: repairOrder.roNumber,
    }),
  });
}

/** Ask AutoFiveStar to create/send a review request. */
export async function createReviewRequest(
  review: ReviewRequest,
  customer: Customer
): Promise<IntegrationResult<{ externalId: string }>> {
  return call<{ externalId: string }>("/review-requests", {
    method: "POST",
    body: JSON.stringify({
      channel: review.channel,
      email: customer.email,
      phone: customer.phone,
      customerName: `${customer.firstName} ${customer.lastName}`,
    }),
  });
}

/** Poll review status by external id. */
export async function fetchReviewStatus(externalId: string): Promise<IntegrationResult> {
  return call(`/review-requests/${encodeURIComponent(externalId)}`);
}

/** Generate a suggested reply to a public review. */
export async function draftReviewReply(input: {
  rating: number;
  text: string;
}): Promise<IntegrationResult<{ reply: string }>> {
  return call<{ reply: string }>("/reviews/draft-reply", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
