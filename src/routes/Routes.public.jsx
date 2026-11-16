import React from 'react';
import HomePage from '../pages/PublicPages/Home/HomePage';
import ProjectsPage from '../pages/PublicPages/Projects/ProjectsPage';
import CertificatesPage from '../pages/PublicPages/Certificates/CertificatesPage';
import CollaboratorsPage from '../pages/PublicPages/Collaborators/CollaboratorsPage';
import AboutPage from '../pages/PublicPages/About/AboutPage';

export const PublicRoutes = [
  {
    key: 'home',
    path: '/',
    element: <HomePage />,
  },
  {
    key: 'projects',
    path: '/projects',
    element: <ProjectsPage />,
  },
  {
    key: 'certificates',
    path: '/certificates',
    element: <CertificatesPage />,
  },
  {
    key: 'collaborators',
    path: '/collaborators',
    element: <CollaboratorsPage />,
  },
  {
    key: 'about',
    path: '/about',
    element: <AboutPage />,
  },
];

export default PublicRoutes;
