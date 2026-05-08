import MicrosoftUiUxImg from '../assets/images/Foundamental for UI UX design.png';
import GreatLearningReactImg from '../assets/images/React Js.png';
import GreatLearningUiUxImg from '../assets/images/ui ux.png';
import CodlWebDesignImg from '../assets/images/Web designing.png';
import CodlPythonImg from '../assets/images/Python for Beginers.png';
import CodlFrontendImg from '../assets/images/Frontend.png';

const certificates = [
  {
    category: 'Microsoft / Coursera',
    items: [
      {
        id: 'microsoft-uiux-2026',
        title: 'Fundamentals of UI/UX Design',
        issuer: 'Microsoft (Coursera)',
        date: '2026-01-21',
        skills: 'UI/UX design fundamentals',
        image: MicrosoftUiUxImg,
        includeInPrint: true,
      },
    ],
  },
  {
    category: 'Great Learning',
    items: [
      {
        id: 'greatlearning-reactjs-2024',
        title: 'React JS Tutorial',
        issuer: 'Great Learning Academy',
        date: '2024-06-01',
        skills: 'React fundamentals',
        image: GreatLearningReactImg,
        includeInPrint: true,
      },
      {
        id: 'greatlearning-uiux-2024',
        title: 'UI / UX for Beginners',
        issuer: 'Great Learning Academy',
        date: '2024-06-01',
        skills: 'UI/UX foundations',
        image: GreatLearningUiUxImg,
        includeInPrint: true,
      },
    ],
  },
  {
    category: 'University of Moratuwa (CODL)',
    items: [
      {
        id: 'codl-webdesign-2024',
        title: 'Web Design for Beginners',
        issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa',
        date: '2024-06-01',
        skills: 'Web design basics',
        image: CodlWebDesignImg,
        includeInPrint: true,
      },
      {
        id: 'codl-python-2024',
        title: 'Python for Beginners',
        issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa',
        date: '2024-06-17',
        skills: 'Python basics',
        image: CodlPythonImg,
        includeInPrint: true,
      },
      {
        id: 'codl-frontend-2024',
        title: 'Front-End Web Development',
        issuer: 'Centre for Open & Distance Learning (CODL), University of Moratuwa',
        date: '2024-06-01',
        skills: 'HTML, CSS, JavaScript fundamentals',
        image: CodlFrontendImg,
        includeInPrint: true,
      },
    ],
  },
];

export default certificates;
