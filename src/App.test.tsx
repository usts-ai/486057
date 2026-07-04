import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test("renders homepage hero", () => {
  render(<App />);
  expect(screen.getAllByText("Maison Aurelie").length).toBeGreaterThan(0);
  expect(screen.getByText("Plateforme WordPress V2 — IA Augmentee")).toBeInTheDocument();
});
