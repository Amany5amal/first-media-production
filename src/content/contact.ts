import { site, contactCopy } from "./site";

export function quoteWhatsAppUrl(input: { name: string; phone: string; service: string; message: string }) {
  const text = [contactCopy.formTitle, `${contactCopy.name}: ${input.name}`, `${contactCopy.phone}: ${input.phone}`, `${contactCopy.service}: ${input.service}`, `${contactCopy.message}: ${input.message}`].join("\n");
  return `${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
