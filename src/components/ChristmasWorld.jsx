import { Music, Pause, Snowflake, Sparkles, Star, TreePine } from 'lucide-react'
import ChristmasTree from './ChristmasTree.jsx'
import { GoldDivider } from './Ornaments.jsx'
import { useMusic } from '../context/MusicContext.jsx'

const features = [
  {
    icon: Snowflake,
    title: 'Falling snow',
    copy: 'Soft, slow and endless, as if the whole evening has paused for you.',
  },
  {
    icon: Star,
    title: 'One patient star',
    copy: 'A quiet light above the tree, keeping watch over every wish.',
  },
  {
    icon: Sparkles,
    title: 'Golden warmth',
    copy: 'Low amber light and tiny ornaments, glowing like small promises.',
  },
  {
    icon: Music,
    title: 'A gentle melody',
    copy: 'A soft music-box arrangement, composed to feel like winter warmth.',
  },
]

export default function ChristmasWorld({ reducedMotion = false }) {
  const { playing, toggle } = useMusic()

  return (
    <section id="christmas" className="section christmas-section" aria-labelledby="christmas-title">
      <div className="section-glow christmas-glow-a" aria-hidden="true" />
      <div className="section-glow christmas-glow-b" aria-hidden="true" />

      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <TreePine size={13} strokeWidth={1.4} aria-hidden="true" />
            A Christmas Wonderland
          </p>
          <h2 id="christmas-title" className="section-title">
            Step Into Our <span className="script-accent">Snow Globe</span>
          </h2>
          <GoldDivider />
          <p className="section-sub">
            A little winter world, built slowly and carefully, because you deserve more
            than a card this Christmas.
          </p>
        </header>

        <div className="christmas-grid">
          <div className="tree-stage reveal">
            <div className="tree-stage-frame">
              <span className="tree-stage-corner tree-stage-corner-tl" aria-hidden="true" />
              <span className="tree-stage-corner tree-stage-corner-tr" aria-hidden="true" />
              <span className="tree-stage-corner tree-stage-corner-bl" aria-hidden="true" />
              <span className="tree-stage-corner tree-stage-corner-br" aria-hidden="true" />
              <ChristmasTree reducedMotion={reducedMotion} />
              <div className="tree-stage-caption">
                <span className="tree-caption-line" aria-hidden="true" />
                <p>&ldquo;A winter evening, kept warm by thoughts of you.&rdquo;</p>
                <span className="tree-caption-meta">Christmas 2026</span>
              </div>
            </div>
            <div className="tree-stage-notes" aria-hidden="true">
              <span>
                <Snowflake size={12} strokeWidth={1.3} />
                Snow, always falling
              </span>
              <span>
                <Sparkles size={12} strokeWidth={1.3} />
                Lights, always glowing
              </span>
            </div>
          </div>

          <div className="christmas-copy reveal">
            <div className="glass-card christmas-card">
              <p className="christmas-eyebrow">
                <Sparkles size={14} strokeWidth={1.4} aria-hidden="true" />
                Your own winter evening
              </p>
              <h3>Every light in this little world is thinking of you.</h3>
              <p>
                I wanted to give you somewhere quiet to stand for a moment. No noise,
                no hurry. Just snow, gold light, and the feeling that someone thought
                of you with care.
              </p>

              <ul className="christmas-features">
                {features.map((feature) => {
                  const Icon = feature.icon
                  return (
                    <li key={feature.title}>
                      <span className="feature-icon">
                        <Icon size={16} strokeWidth={1.4} aria-hidden="true" />
                      </span>
                      <span>
                        <strong>{feature.title}</strong>
                        {feature.copy}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <button type="button" className="btn btn-gold christmas-music-btn" onClick={toggle}>
                {playing ? (
                  <Pause size={16} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Music size={16} strokeWidth={1.6} aria-hidden="true" />
                )}
                <span>{playing ? 'Pause Our Christmas Music' : 'Play Our Christmas Music'}</span>
              </button>
              <p className="christmas-music-note">
                Music never starts on its own. Volume and mute live in the player at the
                bottom of the screen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
