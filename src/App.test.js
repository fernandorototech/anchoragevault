// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders anchoragevault title', () => {
    render(<App />);
    const titleElement = screen.getByText(/anchoragevault/i);
    expect(titleElement).toBeInTheDocument();
});
