// Line drawings, one per group. The keys match `icon` in data/properties.js.
const ICONS = {
  kitchen: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2.5-3-5.5S15.3 3 17 3s3 2.5 3 5.5S19 14 17 14z',
  bathroom: 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM7 19l-1 2M17 19l1 2M6 12V6a2.5 2.5 0 0 1 5 0M9 6h4',
  bedroom: 'M3 19v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 16h18M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M9 11V9h6v2',
  comfort: 'M3 9c5-5 13-5 18 0M6 12.5c3.5-3.3 8.5-3.3 12 0M9 16c1.8-1.7 4.2-1.7 6 0M12 19.5h.01',
  parking: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM10 17V7h3a3 3 0 0 1 0 6h-3',
  safety: 'M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
}

export default function Amenities({ groups }) {
  return (
    <section aria-labelledby="amenities">
      <h2 id="amenities">What’s included</h2>
      <div className="amenities">
        {groups.map(({ group, icon, items }) => (
          <div key={group} className="amenities__group">
            <h3>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ICONS[icon]} />
              </svg>
              {group}
            </h3>
            {/* Safari stops announcing unbulleted lists as lists without the role. */}
            <ul role="list">
              {items.map(({ name, detail }) => (
                <li key={name}>
                  {name}
                  {detail && <span>{detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
