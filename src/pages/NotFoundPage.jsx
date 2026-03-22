import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-[600px]'>
      <h1 className='text-6xl font-bold text-indigo-600 mb-4'>404</h1>
      <h2 className='text-3xl font-bold mb-4'>Page Not Found</h2>
      <p className='text-xl text-gray-600 mb-8'>
        The page you are looking for doesn't exist.
      </p>
      <Link
        to='/'
        className='bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition'
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
