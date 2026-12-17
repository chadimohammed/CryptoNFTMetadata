// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTMetadata title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTMetadata/i);
    expect(titleElement).toBeInTheDocument();
});
