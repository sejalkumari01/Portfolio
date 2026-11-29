import cpiImg1 from '../assets/gallery/cpi-1.jpg';
import cpiImg2 from '../assets/gallery/cpi-2.jpg';
import cpiImg3 from '../assets/gallery/cpi-3.jpg';
import cpiImg4 from '../assets/gallery/cpi-4.jpg';
import cpiImg5 from '../assets/gallery/cpi-5.jpg';
import kzImg1 from '../assets/gallery/kz-1.jpg';
import kzImg2 from '../assets/gallery/kz-2.jpg';
import kzImg3 from '../assets/gallery/kz-3.jpg';
import kzImg4 from '../assets/gallery/kz-4.jpg';
import docFile1 from '../assets/gallery/LMS_architecture_documentation.md?url';
import docFile2 from '../assets/gallery/LMS_konzeptes.docx?url';
import { PROJECTS } from './projects';

const fromProject = (index) => ({
  t: PROJECTS[index].title,
  im: [[PROJECTS[index].image, PROJECTS[index].caption]],
  f: [],
});

export const GALLERY_PROJECTS = [
  {
    t: 'All India CPI Inflation Analysis',
    im: [
      [cpiImg1, "Rising impact of crude oil prices on economic indices, 2021 to 2023"],
      [cpiImg2, "Impact of COVID-19 on month-on-month inflation"],
      [cpiImg3, "Inflation trends 2022 to 2023: volatility, stabilisation and food price impact"],
      [cpiImg4, "Year-on-year inflation trends, 2017 to 2023"],
      [cpiImg5, "Sector spending: necessities over discretionary expenses"]
    ],
    f: [],
  },
  {
    t: 'Konzeptes',
    im: [
      [kzImg1, "Konzeptes login screen"],
      [kzImg2, "Konzeptes login success message"],
      [kzImg3, "Konzeptes welcome screen with grade and learning language"],
      [kzImg4, "Konzeptes practice home with exercise cards"]
    ],
    f: [
      ["LMS architecture documentation (Markdown)", docFile1, "LMS_architecture_documentation.md"],
      ["LMS Konzeptes concept document (Word)", docFile2, "LMS_konzeptes.docx"]
    ],
  },
  fromProject(0),
  fromProject(1),
  fromProject(2),
];
