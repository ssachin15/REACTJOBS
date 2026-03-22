import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLoaderData } from 'react-router-dom';
import { toast } from 'react-toastify';

const EditJobPage = ({ updateJobSubmit }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const job = useLoaderData();

  const [formData, setFormData] = useState({
    title: '',
    type: 'Full-Time',
    description: '',
    location: '',
    salary: '',
    company: {
      name: '',
      description: '',
      contactEmail: '',
      contactPhone: '',
    },
  });

  useEffect(() => {
    if (job) {
      setFormData(job);
    }
  }, [job]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('company.')) {
      const key = name.split('.')[1];
      setFormData({
        ...formData,
        company: {
          ...formData.company,
          [key]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateJobSubmit(formData);
      toast.success('Job updated successfully!');
      navigate(`/jobs/${id}`);
    } catch (error) {
      toast.error('Error updating job');
      console.error('Error:', error);
    }
  };

  return (
    <section className='bg-indigo-50 py-8 px-4'>
      <div className='container m-auto max-w-2xl'>
        <div className='bg-white p-6 rounded-lg shadow-md'>
          <h2 className='text-3xl font-bold mb-6'>Edit Job</h2>

          <form onSubmit={handleSubmit}>
            <div className='mb-6'>
              <label className='block text-gray-700 font-bold mb-2'>Job Title</label>
              <input
                type='text'
                name='title'
                value={formData.title}
                onChange={handleChange}
                required
                placeholder='e.g. Beautiful React Developer'
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-bold mb-2'>Job Type</label>
              <select
                name='type'
                value={formData.type}
                onChange={handleChange}
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
              >
                <option value='Full-Time'>Full-Time</option>
                <option value='Part-Time'>Part-Time</option>
                <option value='Contract'>Contract</option>
                <option value='Temporary'>Temporary</option>
              </select>
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-bold mb-2'>Location</label>
              <input
                type='text'
                name='location'
                value={formData.location}
                onChange={handleChange}
                required
                placeholder='e.g. Boston, MA'
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-bold mb-2'>Salary</label>
              <input
                type='text'
                name='salary'
                value={formData.salary}
                onChange={handleChange}
                required
                placeholder='e.g. $70K - $80K'
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-bold mb-2'>Job Description</label>
              <textarea
                name='description'
                value={formData.description}
                onChange={handleChange}
                required
                rows='4'
                placeholder='Describe the job position...'
                className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
              ></textarea>
            </div>

            <div className='border-t pt-6'>
              <h3 className='text-2xl font-bold mb-6'>Company Information</h3>

              <div className='mb-6'>
                <label className='block text-gray-700 font-bold mb-2'>Company Name</label>
                <input
                  type='text'
                  name='company.name'
                  value={formData.company.name}
                  onChange={handleChange}
                  required
                  placeholder='Company name'
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
                />
              </div>

              <div className='mb-6'>
                <label className='block text-gray-700 font-bold mb-2'>Company Description</label>
                <textarea
                  name='company.description'
                  value={formData.company.description}
                  onChange={handleChange}
                  required
                  rows='4'
                  placeholder='What does your company do?'
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
                ></textarea>
              </div>

              <div className='mb-6'>
                <label className='block text-gray-700 font-bold mb-2'>Contact Email</label>
                <input
                  type='email'
                  name='company.contactEmail'
                  value={formData.company.contactEmail}
                  onChange={handleChange}
                  required
                  placeholder='email@example.com'
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
                />
              </div>

              <div className='mb-6'>
                <label className='block text-gray-700 font-bold mb-2'>Contact Phone</label>
                <input
                  type='tel'
                  name='company.contactPhone'
                  value={formData.company.contactPhone}
                  onChange={handleChange}
                  required
                  placeholder='123-456-7890'
                  className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-indigo-500'
                />
              </div>
            </div>

            <div className='flex gap-4 mt-6'>
              <button
                type='submit'
                className='w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 font-bold'
              >
                Update Job
              </button>
              <button
                type='button'
                onClick={() => navigate(`/jobs/${id}`)}
                className='w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 font-bold'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EditJobPage;
