const DEFAULT_WEB3FORMS_ACCESS_KEY = '7f5dff33-b1e4-4b77-a699-e70ddd0cb374';

export interface Web3FormsLeadPayload {
  name: string;
  mobile: string;
  email?: string | null;
  interestedProject: string;
  propertyType?: string | null;
  configuration?: string | null;
  budgetRange?: string | null;
  purpose?: string | null;
  preferredVisitDate?: string | null;
  preferredVisitTime?: string | null;
  preferredContactMethod?: string | null;
  message?: string | null;
  sourcePage: string;
  leadId?: string;
}

export interface Web3FormsResult {
  success: boolean;
  message?: string;
}

export async function submitToWeb3Forms(
  payload: Web3FormsLeadPayload
): Promise<Web3FormsResult> {
  const accessKey =
    (import.meta as unknown as { env?: Record<string, string | undefined> })
      .env?.VITE_WEB3FORMS_ACCESS_KEY?.trim() || DEFAULT_WEB3FORMS_ACCESS_KEY;

  const summaryLines = [
    `Name: ${payload.name}`,
    `Mobile: ${payload.mobile}`,
    payload.email ? `Email: ${payload.email}` : null,
    `Interested Project: ${payload.interestedProject}`,
    payload.propertyType ? `Property Type: ${payload.propertyType}` : null,
    payload.configuration ? `Configuration: ${payload.configuration}` : null,
    payload.budgetRange ? `Budget Preference: ${payload.budgetRange}` : null,
    payload.purpose ? `Purpose: ${payload.purpose}` : null,
    payload.preferredVisitDate
      ? `Preferred Visit Date: ${payload.preferredVisitDate}`
      : null,
    payload.preferredVisitTime
      ? `Preferred Visit Time: ${payload.preferredVisitTime}`
      : null,
    payload.preferredContactMethod
      ? `Preferred Contact: ${payload.preferredContactMethod}`
      : null,
    payload.leadId ? `Reference ID: ${payload.leadId}` : null,
    `Source: ${payload.sourcePage}`,
    payload.message ? `Notes: ${payload.message}` : null,
  ].filter(Boolean);

  const body: Record<string, string> = {
    access_key: accessKey,
    subject: `New Shalimar OneWorld Lead — ${payload.interestedProject} (${payload.name})`,
    from_name: 'Shalimar OneWorld Portal — GreenNest Realtors',
    name: payload.name,
    mobile: payload.mobile,
    interested_project: payload.interestedProject,
    source_page: payload.sourcePage,
    message: summaryLines.join('\n'),
  };

  if (payload.email) {
    body.email = payload.email;
    body.replyto = payload.email;
  }
  if (payload.propertyType) body.property_type = payload.propertyType;
  if (payload.configuration) body.configuration = payload.configuration;
  if (payload.budgetRange) body.budget_range = payload.budgetRange;
  if (payload.purpose) body.purpose = payload.purpose;
  if (payload.preferredVisitDate) body.visit_date = payload.preferredVisitDate;
  if (payload.preferredVisitTime) body.visit_time = payload.preferredVisitTime;
  if (payload.preferredContactMethod) {
    body.preferred_contact_method = payload.preferredContactMethod;
  }
  if (payload.leadId) body.lead_reference_id = payload.leadId;

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;
    return {
      success: Boolean(res.ok && data?.success),
      message: data?.message,
    };
  } catch {
    return { success: false };
  }
}
