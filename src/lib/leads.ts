const DEFAULT_SOURCE = "Website Form";
const DEFAULT_STATUS = "New Lead";
const SHEET_TIME_ZONE = "Asia/Kolkata";

export type LeadFormValues = {
  name: string;
  phone: string;
  childClass: string;
  city: string;
  challenge: string;
  language: string;
};

export type LeadSheetRow = {
  Date: string;
  "Parent Name": string;
  Phone: string;
  "Child Class": string;
  City: string;
  Language: string;
  "Maths Challenge": string;
  Source: string;
  Status: string;
  "Follow up date": string;
  Notes: string;
};

export const WHATSAPP_NUMBER_DISPLAY = "+91 8591292218";
export const WHATSAPP_NUMBER_LINK = "918591292218";

const formatLeadDate = (date: Date) => {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: SHEET_TIME_ZONE,
  });

  const parts = formatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";

  return `${year}-${month}-${day}`;
};

export const buildLeadSheetRow = (values: LeadFormValues): LeadSheetRow => ({
  Date: formatLeadDate(new Date()),
  "Parent Name": values.name.trim(),
  Phone: values.phone.trim(),
  "Child Class": values.childClass.trim(),
  City: values.city.trim(),
  Language: values.language.trim(),
  "Maths Challenge": values.challenge.trim(),
  Source: DEFAULT_SOURCE,
  Status: DEFAULT_STATUS,
  "Follow up date": "",
  Notes: "",
});

const postLead = async (webhookUrl: string, row: LeadSheetRow) => {
  const payload = JSON.stringify(row);

  try {
    const response = await fetch(webhookUrl, {
      body: payload,
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      method: "POST",
      mode: "cors",
    });

    if (!response.ok) {
      throw new Error(`Lead webhook responded with ${response.status}`);
    }
  } catch (error) {
    await fetch(webhookUrl, {
      body: payload,
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      method: "POST",
      mode: "no-cors",
    });

    if (!(error instanceof TypeError)) {
      throw error;
    }
  }
};

export const submitLead = async (values: LeadFormValues) => {
  const webhookUrl = import.meta.env.VITE_LEADS_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    throw new Error("Missing lead webhook URL. Set VITE_LEADS_WEBHOOK_URL before deploying.");
  }

  return postLead(webhookUrl, buildLeadSheetRow(values));
};
