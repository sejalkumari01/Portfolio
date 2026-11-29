import { useEffect, useRef, useState } from 'react';
import { GALLERY_PROJECTS } from '../data/gallery';

export default function GalleryModal({ isOpen, onClose, openerRef }) {
  const [lbOpen, setLbOpen] = useState(false);
  const [cur, setCur] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);

  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lbCloseRef = useRef(null);
  const lbNextRef = useRef(null);
  const lbRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      if (modalRef.current) modalRef.current.scrollTop = 0;
      closeBtnRef.current?.focus();
    } else {
      document.documentElement.style.overflow = '';
      setLbOpen(false);
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const handleCloseGallery = () => {
    setLbOpen(false);
    onClose();
    openerRef?.current?.focus();
  };

  const openLightbox = (index) => {
    setCur(index);
    setImgIdx(0);
    setLbOpen(true);
    setTimeout(() => {
      const count = GALLERY_PROJECTS[index].im.length;
      if (count < 2) {
        lbCloseRef.current?.focus();
      } else {
        lbNextRef.current?.focus();
      }
    }, 0);
  };

  const step = (delta) => {
    const count = GALLERY_PROJECTS[cur].im.length;
    setImgIdx((prev) => (prev + delta + count) % count);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!lbOpen) {
        if (e.key === 'Escape' && isOpen) {
          handleCloseGallery();
        }
        return;
      }
      if (e.key === 'Escape') {
        setLbOpen(false);
      } else if (e.key === 'ArrowRight') {
        step(1);
      } else if (e.key === 'ArrowLeft') {
        step(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activeProject = GALLERY_PROJECTS[cur];
  const totalImages = activeProject.im.length;
  const safeIdx = ((imgIdx % totalImages) + totalImages) % totalImages;
  const currentImage = activeProject.im[safeIdx];

  return (
    <div
      ref={modalRef}
      className="gv"
      id="gal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gvTitle"
      hidden={!isOpen}
    >
      <div className="gv-top">
        <h2 id="gvTitle">Project gallery</h2>
        <button ref={closeBtnRef} type="button" id="gvClose" onClick={handleCloseGallery}>
          Close ✕
        </button>
      </div>
      <div className="gv-in" id="gvBody">
        <div className="gv-colls" id="gvColl">
          {GALLERY_PROJECTS.map((p, i) => (
            <button
              key={p.t}
              className="gk"
              type="button"
              data-i={i}
              aria-label={`View images of ${p.t}`}
              onClick={() => openLightbox(i)}
            >
              <span className="gki">
                <img src={p.im[0][0]} alt="" loading="lazy" />
                {p.im.length > 1 && <em>{p.im.length}</em>}
              </span>
              <b>{p.t}</b>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={lbRef}
        className="gv-lb"
        hidden={!lbOpen}
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === lbRef.current) setLbOpen(false);
        }}
      >
        <button
          ref={lbCloseRef}
          type="button"
          className="lbx"
          aria-label="Close"
          onClick={() => setLbOpen(false)}
        >
          ✕
        </button>
        <button
          type="button"
          className="lbp"
          aria-label="Previous image"
          hidden={totalImages < 2}
          onClick={() => step(-1)}
        >
          ‹
        </button>
        <img src={currentImage[0]} alt={currentImage[1]} />
        <button
          ref={lbNextRef}
          type="button"
          className="lbn"
          aria-label="Next image"
          hidden={totalImages < 2}
          onClick={() => step(1)}
        >
          ›
        </button>
        <div className="lbf">
          <span className="lbc">
            {totalImages > 1
              ? `${activeProject.t}  ${safeIdx + 1} / ${totalImages}`
              : activeProject.t}
          </span>
          <span className="lbl">
            {activeProject.f.map((x) => (
              <a key={x[2]} className="lbfile" href={x[1]} download={x[2]}>
                Download .{x[2].split('.').pop()}
              </a>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

