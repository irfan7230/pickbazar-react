import React from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <MainLayout>
      <div className="not-found">
        <div className="not-found__code">404</div>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__message">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="not-found__btn">
          ← Go Back Home
        </Link>
      </div>
    </MainLayout>
  );
}
