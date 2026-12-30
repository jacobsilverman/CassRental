import { site } from '../data/site.js'

// San Diego requires both numbers on every advertisement for a short-term rental.
export default function LicenseNumbers({ className }) {
  const { licenseNumber, taxCertificate } = site
  const parts = [
    licenseNumber && `San Diego short-term rental license ${licenseNumber}`,
    taxCertificate && `TOT certificate ${taxCertificate}`,
  ].filter(Boolean)
  return parts.length > 0 && <p className={className}>{parts.join(' · ')}</p>
}
