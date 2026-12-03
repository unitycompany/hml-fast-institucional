/**
 * ABNT address formatting utilities.
 * Standard: "Logradouro, Nº - Bairro, Cidade - UF, CEP XXXXX-XXX"
 * Example:  "R. Vitória, 251 - Alterosas, Serra - ES, CEP 29167-027"
 */

interface AddressParts {
  logradouroNumero: string; // e.g. "R. Vitória, 251"
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}

/**
 * Compose a formatted ABNT address line from individual parts.
 */
export function composeABNTAddress(parts: AddressParts): string {
  const { logradouroNumero, bairro, cidade, estado, cep } = parts;

  if (!logradouroNumero) return "";

  let result = logradouroNumero;
  if (bairro) result += ` - ${bairro}`;
  if (cidade) result += `, ${cidade}`;
  if (estado) result += ` - ${estado}`;
  if (cep) result += `, CEP ${cep}`;

  return result;
}

/**
 * Try to extract "logradouro e número" from an existing ABNT-formatted address
 * using the known neighborhood. Falls back to the whole string.
 */
export function extractLogradouroFromABNT(
  addressLine1: string,
  neighborhood?: string,
): string {
  if (!addressLine1) return "";

  if (neighborhood) {
    const idx = addressLine1.indexOf(` - ${neighborhood}`);
    if (idx > 0) return addressLine1.slice(0, idx).trim();
  }

  // fallback: take everything before the first " - "
  const dashIdx = addressLine1.indexOf(" - ");
  return dashIdx > 0 ? addressLine1.slice(0, dashIdx).trim() : addressLine1;
}

/**
 * Build a Google Maps search URL from an address string.
 */
export function buildMapUrl(address: string): string {
  if (!address) return "";

  const query = address
    .replace(/CEP\s*/g, "")
    .replace(/[,]/g, "")
    .replace(/\s+/g, "+");

  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
