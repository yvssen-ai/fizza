import { Reveal, StaggerGroup, staggerItem } from './Reveal'
import { Counter } from './Counter'
import { stats } from '../data/menu'
import storyImage from '../assets/images/fizza-cheese-pull.jpg'
import { motion } from 'framer-motion'

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-fizza-black px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal y={40} className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src={storyImage}
              alt="Stretchy cheese pull, made the Fizza way"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-fizza-black/50 via-transparent to-transparent" />
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -right-4 rounded-2xl bg-fizza-red px-5 py-4 shadow-xl sm:-right-8"
          >
            <p className="font-display text-2xl font-normal text-fizza-cream">12"</p>
            <p className="font-body text-xs text-fizza-cream/80">cheese pull</p>
          </motion.div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-sm font-normal uppercase tracking-[0.3em] text-fizza-red-light">
              // 03 — Our Story
            </p>
            <h2 className="mt-3 font-display text-4xl font-normal uppercase text-fizza-cream sm:text-5xl">
              Why We Go Big
            </h2>
            <p className="mt-4 font-body text-fizza-cream/65">
              Fizza started with one rule: go big or don't bother. We stack our
              dough thick, load it with a cheese blend that pulls for days, and
              pile toppings on until the box barely closes. No shortcuts, no
              skimping — just fresh, fat, stretchy pizza, made the big way.
            </p>
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={staggerItem}>
                <p className="font-display text-3xl font-normal text-fizza-red-light sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-body text-sm text-fizza-cream/55">{stat.label}</p>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
