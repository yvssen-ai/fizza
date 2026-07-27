import { motion } from 'framer-motion'
import { Reveal, StaggerGroup, staggerItem } from './Reveal'
import { alsoOnMenu, signaturePizzas } from '../data/menu'
import bigFatCheese from '../assets/images/fizza-cheese-pull.jpg'
import pepperoniStacked from '../assets/images/fizza-pepperoni.jpg'
import crispyChicken from '../assets/images/fizza-storefront-pull.jpg'

const images: Record<string, string> = {
  'big-fat-cheese': bigFatCheese,
  'pepperoni-stacked': pepperoniStacked,
  'crispy-chicken-stretch': crispyChicken,
}

export function SignaturePizzas() {
  return (
    <section id="menu" className="relative bg-fizza-black px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-normal uppercase tracking-[0.3em] text-fizza-red-light">
            // 01 — Menu
          </p>
          <h2 className="mt-3 font-display text-4xl font-normal uppercase text-fizza-cream sm:text-5xl">
            Signature Pizzas
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {signaturePizzas.map((pizza) => (
            <motion.article
              key={pizza.id}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-3xl bg-fizza-charcoal shadow-lg shadow-black/30"
            >
              <div className="relative h-56 overflow-hidden sm:h-64">
                <img
                  src={images[pizza.id]}
                  alt={pizza.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fizza-charcoal via-transparent to-transparent" />
                {pizza.tag && (
                  <span className="absolute right-4 top-4 rounded-full bg-fizza-red px-3 py-1 font-display text-xs font-normal tracking-wide text-fizza-cream shadow-md">
                    {pizza.tag}
                  </span>
                )}
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-normal uppercase text-fizza-cream">{pizza.name}</h3>
                  <span className="whitespace-nowrap font-display text-lg font-normal text-fizza-red-light">
                    {pizza.price} LE
                  </span>
                </div>
                <p className="mt-2 font-body text-sm text-fizza-cream/60">{pizza.description}</p>
                <button
                  type="button"
                  className="mt-5 w-full rounded-full bg-fizza-red/10 py-2.5 font-display text-sm font-normal tracking-wide text-fizza-red-light ring-1 ring-fizza-red/40 transition-colors group-hover:bg-fizza-red group-hover:text-fizza-cream"
                >
                  Order
                </button>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1} className="mt-12 sm:mt-16">
          <p className="mb-5 font-display text-sm font-normal uppercase tracking-[0.2em] text-fizza-cream/50">
            Also on the menu
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {alsoOnMenu.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-fizza-cream/10 px-4 py-3.5"
              >
                <div>
                  <p className="font-display text-sm font-normal text-fizza-cream">{item.name}</p>
                  <p className="mt-0.5 font-body text-xs text-fizza-cream/50">{item.description}</p>
                </div>
                <span className="whitespace-nowrap font-display text-sm font-normal text-fizza-red-light">
                  {item.price} LE
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
