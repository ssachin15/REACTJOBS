import { useParams, useLoaderData, Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarker } from 'react-icons/fa';
import { toast } from 'react-toastify';

const JobPage = ({ deleteJob }) => {
  const job = useLoaderData();
  const { id } = useParams();

  const handleDelete = () => {
    const confirm = window.confirm('Are you sure you want to delete this job?');
    if (confirm) {
      deleteJob(id);
      toast.success('Job deleted successfully!');
      // Redirect after delete would be handled by parent
    }
  };

  return (
    <>
      <section className='bg-indigo-700 py-6'>
        <div className='container m-auto py-6 px-6'>
          <Link to='/jobs' className='text-white hover:text-gray-200 flex items-center'>
            <FaArrowLeft className='mr-2' />
            Back to Jobs
          </Link>
        </div>
      </section>

      <section className='bg-white px-4 py-10'>
        <div className='container m-auto'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
            <main className='col-span-3'>
              <div className='bg-white p-6 rounded-lg shadow-md'>
                <div className='mb-6'>
                  <div className='text-gray-500 mb-2'>{job.type}</div>
                  <h1 className='text-3xl font-bold mb-4'>{job.title}</h1>
                  <div className='text-orange-700 flex items-center mb-4'>
                    <FaMapMarker className='mr-2' />
                    <span>{job.location}</span>
                  </div>
                </div>

                <div className='bg-indigo-100 p-4 rounded-lg mb-6'>
                  <h2 className='text-2xl font-bold text-indigo-500 mb-2'>
                    {job.salary} / Year
                  </h2>
                </div>

                <div className='mb-6'>
                  <h3 className='text-xl font-bold mb-2'>Job Description</h3>
                  <p className='text-gray-700 mb-4'>{job.description}</p>
                </div>

                <div className='bg-blue-50 p-4 rounded-lg'>
                  <h3 className='text-xl font-bold mb-2'>About the Company</h3>
                  <h4 className='text-lg font-semibold mb-2'>{job.company.name}</h4>
                  <p className='text-gray-700 mb-4'>{job.company.description}</p>
                  <p className='text-gray-700 mb-2'>
                    <strong>Email:</strong> {job.company.contactEmail}
                  </p>
                  <p className='text-gray-700'>
                    <strong>Phone:</strong> {job.company.contactPhone}
                  </p>
                </div>
              </div>
            </main>

            <aside>
              <div className='bg-white p-6 rounded-lg shadow-md sticky top-6'>
                <h3 className='text-lg font-bold mb-6'>Job Actions</h3>
                <Link
                  to={`/edit-job/${job.id}`}
                  className='w-full bg-indigo-500 text-white text-center py-2 rounded-lg hover:bg-indigo-600 block mb-3'
                >
                  Edit Job
                </Link>
                <button
                  onClick={handleDelete}
                  className='w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600'
                >
                  Delete Job
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export const jobLoader = async ({ params }) => {
  const { id } = params;
  const res = await fetch(`/api/jobs/${id}`);
  const data = await res.json();
  return data;
};

export default JobPage;
