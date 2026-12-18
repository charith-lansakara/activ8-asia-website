'use client';

// Solutions menu data is generated from data/solutions/*.md by scripts/generate-solutions-nav.mjs
// (runs automatically before `npm run dev` and `npm run build`).
import type { SolutionPillar } from './data';
import NavbarClient from './NavbarClient';
import solutionsNav from './solutions-nav.json';

const solutionPillars = solutionsNav as SolutionPillar[];

const Navbar = ({ showTopNav }: { showTopNav: boolean }) => (
  <NavbarClient showTopNav={showTopNav} solutionPillars={solutionPillars} />
);

Navbar.displayName = 'Navbar';
export default Navbar;
