import projectImg1 from '../assets/project-1.jpg';
import projectImg2 from '../assets/project-2.jpg';
import projectImg3 from '../assets/project-3.jpg';
import projectImg4 from '../assets/project-4.jpg';

export const SHORT_TITLES = ['Milano Jewelry', 'Prompt Resume', 'TMDB Movies', 'India Inflation'];

export const PROJECTS = [
  {
    title: "Milano Jewelry retail performance analysis",
    subtitle: "Power BI project",
    tags: ["Power BI","Dashboards","KPI cards","Filters"],
    highlights: ["Vendor performance: $696.77K net sales, $376.05K gross profit and a 54% margin","Monthly sales: $135.47M current period vs $139.53M comparison period, a 2.99% decline","Inventory: 137.657K available units, 11.96% sell-through and 88.36 weeks of supply","Salespeople: $3.14M sales, 62.1% margin, and 261 high-ticket transactions driving 45% of revenue"],
    goal: "Combine four dashboards so Milano Jewelry can review vendors, monthly sales, inventory and salespeople in one place, using KPI cards, comparison charts, filters and scorecards.",
    approach: ["Vendor performance","Monthly sales trend","Inventory management","Salesperson effectiveness"],
    image: projectImg1,
    caption: "Milano Jewelry Power BI dashboards",
    githubUrl: "https://github.com/sejalkumari01",
  },
  {
    title: "Prompt Resume",
    subtitle: "AI resume and cover letter platform concept",
    tags: ["UI design","Front-end","Responsive","Accessibility"],
    highlights: ["Guided flow: describe your work, generate a resume, tailor it to a job description, choose a template","Interactive previews for resume styling, keyword matching and cover-letter creation","Warm neutral backgrounds, green accents, bold type, rounded cards and subtle animations","Responsive layouts with keyboard focus indicators and reduced-motion support"],
    goal: "Help job seekers create resumes and cover letters with AI, and make the product feel approachable and professional. I turned the requirements and user needs into a clear flow and a responsive front-end.",
    approach: ["Understand requirements","Plan the user flow","Design the visual style","Build the responsive UI"],
    image: projectImg2,
    caption: "Prompt Resume landing page design",
    githubUrl: "https://github.com/sejalkumari01",
  },
  {
    title: "TMDB movie data analysis",
    subtitle: "MySQL project",
    tags: ["MySQL","CTEs","Window functions","JSON_TABLE()"],
    highlights: ["Cleaned and transformed release dates; analysed movies by year and decade","Processed JSON-formatted genre data using JSON_TABLE()","Used CTEs and RANK() to find top genres by yearly revenue and rank popular movies within each genre","Built reusable SQL views for budget, revenue, profitability, ROI and average ratings","Investigated highly rated, low-revenue movies and categorised titles by ratings and vote counts"],
    goal: "Explore movie release trends, genre distribution, audience ratings and financial performance using SQL.",
    approach: ["Clean and convert data","Parse JSON genres","Analyse with CTEs and window functions","Package results as views"],
    image: projectImg3,
    caption: "TMDB movie data analysis overview",
    githubUrl: "https://github.com/sejalkumari01/TMDB-Movies-SQL-Analysis-Project",
  },
  {
    title: "India inflation and consumption analysis",
    subtitle: "Rural, urban and combined, 2013 to 2023",
    tags: ["Data analysis","Data visualisation","Inflation","Household spending"],
    highlights: ["Inflation peaked at 7% in 2020, stayed elevated through 2022 and cooled to 4% in 2023","COVID-19 caused a sharp short-term spike in month-on-month inflation, mainly in urban areas","Cereals and spices drove food inflation in 2023, while oil & fat and vegetables saw price declines","Food and beverage is the largest household spending share at 49%"],
    goal: "Show how prices changed over time and how economic factors affected rural, urban and combined households, using the All_India_Index_Upto_April23 dataset (Jan 2013 to Mar 2023).",
    approach: ["Inflation trends 2017 to 2023","COVID-19 and MoM inflation","Food categories and crude oil","Household spending by sector"],
    image: projectImg4,
    caption: "India inflation and consumption analysis report",
    githubUrl: "https://github.com/sejalkumari01",
  }
];
