import { useRef, useState } from 'react';
import profilePhoto from '../assets/profile-photo.jpg';

export default function About() {
  const [imgSrc, setImgSrc] = useState(profilePhoto);
  const [hasPhoto, setHasPhoto] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const loadPhotoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImgSrc(reader.result);
      setHasPhoto(true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="about">
      <div className="wrap ab4">
        <div className="avw rv">
          <div className="avs">
            <label
              className={`photo ph-about${hasPhoto ? ' has' : ''}${isDragging ? ' drag' : ''}`}
              id="photo"
              tabIndex={0}
              aria-label="Add your photo"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              onDragEnter={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                setIsDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                loadPhotoFile(e.dataTransfer.files[0]);
              }}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                id="pf"
                onChange={(e) => loadPhotoFile(e.target.files[0])}
              />
              <img
                id="pi"
                src={imgSrc}
                alt="Portrait of Sejal Kumari"
                hidden={!hasPhoto}
                onLoad={() => setHasPhoto(true)}
                onError={() => setHasPhoto(false)}
              />
              <div className="phd">
                <svg
                  viewBox="0 0 24 24"
                  width="38"
                  height="38"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8a2 2 0 012-2h2l1.5-2h7L17 6h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <circle cx="12" cy="13" r="3.6" />
                </svg>
                <b>Add your photo</b>
                <small>Click or drop an image here</small>
              </div>
            </label>
          </div>
          <span className="stk avt" style={{ rotate: '-5deg' }}>
            Hi, I'm Sejal!
          </span>
          <svg className="avsp" width="34" height="34" viewBox="0 0 24 24">
            <path d="M12 1l2 9 9 2-9 2-2 9-2-9-9-2 9-2z" fill="#ec9a9a" />
          </svg>
        </div>

        <div>
          <span className="lab2 rv">ABOUT ME</span>
          <h2 className="rv">
            Analysis with purpose.
            <br />
            <i>Delivery with care.</i>
          </h2>
          <p className="rv">
            I believe good delivery starts with understanding. I work with stakeholders and teams
            to turn business needs into clear requirements, dependable reporting and software people
            adopt. Experienced in requirement gathering, functional documentation, stakeholder
            management, process analysis, UAT and project coordination, with Excel, Power BI, SQL
            and data analysis.
          </p>
        </div>
      </div>
    </section>
  );
}

