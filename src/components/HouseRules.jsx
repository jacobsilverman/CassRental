import { houseRules } from '../data/properties.js'

const PERSON = 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0'
// Line drawings, one per rule. The keys match `icon` in data/properties.js.
const ICONS = {
  guests: `${PERSON}M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6`,
  visitors: `${PERSON}M17 8l4.5 4.5M21.5 8L17 12.5`,
  pets: 'M12 12.5c-2.6 0-4.5 2.3-4.5 4.4 0 1.5 1.1 2.4 2.4 2.4.8 0 1.4-.4 2.1-.4s1.3.4 2.1.4c1.3 0 2.4-.9 2.4-2.4 0-2.1-1.9-4.4-4.5-4.4zM5.5 11v1M9.5 6.5v1.5M14.5 6.5v1.5M18.5 11v1M3 3l18 18',
  smoking: 'M3 14h12v4H3zM18 14v4M21 14v4M18 11c0-2.5 2.5-2 2.5-5M3 3l18 18',
  events: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9.8 13.3l4.4 4.4M14.2 13.3l-4.4 4.4',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
}

export default function HouseRules({ maxGuests }) {
  const rules = maxGuests ? [{ name: `Up to ${maxGuests} overnight guests`, icon: 'guests' }, ...houseRules] : houseRules
  return (
    <section className="house-rules" aria-labelledby="rules">
      <h2 id="rules">House rules</h2>
      <ul role="list">
        {rules.map(({ name, detail, icon }) => (
          <li key={name}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={ICONS[icon]} />
            </svg>
            <div>
              {name}
              {detail && <span>{detail}</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
