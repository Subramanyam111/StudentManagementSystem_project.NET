import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title = 'Student Management System' }) => {
  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/">
            <i className="bi bi-mortarboard me-2"></i>
            Student Management System
          </a>
          <div className="navbar-nav ms-auto">
            <span className="navbar-text text-white-50">
              Admin Panel
            </span>
          </div>
        </div>
      </nav>
      
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="bg-white rounded shadow-sm p-4">
              <h1 className="h3 text-primary mb-4 border-bottom pb-2">
                {title}
              </h1>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};