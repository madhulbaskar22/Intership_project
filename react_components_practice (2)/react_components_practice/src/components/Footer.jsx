import React from 'react';
import Button from './Button';

function Footer({ brandName, year, onResetAll }) {
  return (
    <footer className="site-footer">
      <p>
        © {year} <strong>{brandName}</strong> — Week 1 React Components Practice
      </p>
      {onResetAll && (
        <Button label="Reset Demo State" variant="secondary" onClick={onResetAll} />
      )}
    </footer>
  );
}

export default Footer;
