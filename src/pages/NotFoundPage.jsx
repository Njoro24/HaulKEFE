import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-light">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4 font-syne">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Page not found</p>
        <Link to="/" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90">
          Go Home
        </Link>
      </div>
    </div>
  );
};
