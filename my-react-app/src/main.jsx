import React from "react";
import ReactDOM from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router";
import './index.css'
import App from './App.jsx'
import Intro from './pages/Intro.jsx'
import OnPageChecker from './pages/on-page-checker.jsx'
import TechnicalAudit from './pages/technical-audit.jsx'
import KeywordResearch from './pages/keyword-research.jsx'
import ContentCreation from './pages/content-creation.jsx'
import PromptGeneration from './pages/prompt-generation.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Intro,
      },
      {
        path: "/instructions",
        Component: Intro,
      },
      {
        path: "/on-page-checker",
        Component: OnPageChecker,
      },
      {
        path: "/technical-audit",
        Component: TechnicalAudit,
      },
      {
        path: "/keyword-research",
        Component: KeywordResearch,
      },
      {
        path: "/content-creation",
        Component: ContentCreation,
      },
      {
        path: "/prompt-generation",
        Component: PromptGeneration,
      },
    ],
  },
]);

const root = document.getElementById('root');

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />
)
