import { PROJECTS, SHORT_TITLES } from '../data/projects';
import { GALLERY_PROJECTS } from '../data/gallery';

const POS = [
  [
    { left: '-5%', top: '6%' },
    { right: '-7%', top: '34%' },
    { left: '4%', bottom: '5%' },
  ],
  [
    { right: '-5%', top: '8%' },
    { left: '-7%', top: '40%' },
    { right: '6%', bottom: '4%' },
  ],
  [
    { left: '-4%', top: '10%' },
    { right: '-6%', top: '44%' },
    { left: '8%', bottom: '3%' },
  ],
];

export default function Projects({ onOpenGallery, galOpenRef }) {
  return (
    <>
      <section id="projects">
        <div
          className="fl"
          data-d="-28"
          style={{ left: '1%', top: '6%', color: '#7a5a5c', rotate: '-10deg' }}
        >
          <svg
            viewBox="0 0 120 220"
            width="130"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            <use href="#br" />
          </svg>
        </div>
        <div className="fl" data-d="40" style={{ right: '4%', bottom: '5%' }}>
          <svg width="34" height="34" viewBox="0 0 24 24">
            <path d="M12 1l2 9 9 2-9 2-2 9-2-9-9-2 9-2z" fill="#e0343f" opacity=".75" />
          </svg>
        </div>

        <div className="wrap">
          <span className="lab rv">Selected projects</span>
          <h2 className="t rv" data-w="I’m proud of">
            Projects
          </h2>
          <p className="sub rv" style={{ marginTop: '-14px' }}>
            Power BI dashboards, SQL analysis and a resume platform concept.
          </p>

          <div className="pch" id="pstack">
            {PROJECTS.map((p, i) => (
              <article
                key={p.title}
                className={`ch ${i % 2 ? 'rev' : ''} rv`}
                id={`ch${i + 1}`}
                data-i={i}
              >
                <div className="chv">
                  <div className="fr shotf">
                    <img src={p.image} alt={p.caption} loading="lazy" />
                  </div>
                  <i className="tape" />
                  {p.tags.slice(0, 3).map((t, k) => (
                    <div
                      key={t}
                      className="fl"
                      data-d={k % 2 ? -34 : 38}
                      style={POS[i % 3][k]}
                    >
                      <span className="stk" style={{ rotate: `${k % 2 ? 5 : -6}deg` }}>
                        {t}
                      </span>
                    </div>
                  ))}
                  <small className="cap">{p.caption}</small>
                </div>

                <div className="cht">
                  <span className="lab3">
                    PROJECT 0{i + 1}
                    {p.subtitle ? ` · ${p.subtitle.toUpperCase()}` : ''}
                  </span>
                  <h3>{p.title}</h3>
                  <blockquote className="goal">{p.goal}</blockquote>
                  <div className="hl">
                    {p.highlights.map((x) => (
                      <div key={x}>{x}</div>
                    ))}
                  </div>
                  <div className="ap">
                    {p.approach.map((x, k) => (
                      <div key={x}>
                        <i>{k + 1}</i>
                        <span>{x}</span>
                      </div>
                    ))}
                  </div>
                  <div className="tg">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <a
                    className="b f ghl"
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub &nbsp;→
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="gcta rv" id="gallery">
            <div className="gcov" id="gstrip" aria-hidden="true" onClick={onOpenGallery}>
              {GALLERY_PROJECTS.slice(0, 4).map((p) => (
                <i key={p.t}>
                  <img src={p.im[0][0]} alt="" loading="lazy" />
                </i>
              ))}
            </div>
            <div className="gcta-t">
              <h3>Want to see more of my projects?</h3>
              <p>Open the gallery to browse the screens, dashboards and files from each one.</p>
            </div>
            <button
              ref={galOpenRef}
              className="b f"
              id="galOpen"
              type="button"
              aria-haspopup="dialog"
              onClick={onOpenGallery}
            >
              View the gallery &nbsp;→
            </button>
          </div>
        </div>
      </section>

      <div className="prail" id="prail" role="navigation" aria-label="Project progress">
        {PROJECTS.map((_, i) => (
          <a
            key={SHORT_TITLES[i]}
            href={`#ch${i + 1}`}
            aria-label={`Project ${i + 1}: ${SHORT_TITLES[i]}`}
          />
        ))}
      </div>
    </>
  );
}
