import { checkoutSteps } from '../data/properties.js'

export default function CheckoutSteps({ slug }) {
  const steps = checkoutSteps.filter(({ only }) => !only || only === slug)
  return (
    <section className="checkout" aria-labelledby="checkout">
      <h2 id="checkout">Before you check out</h2>
      <ol role="list">
        {steps.map(({ name, detail }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
