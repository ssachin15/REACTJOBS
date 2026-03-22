import Hero from '../components/Hero';
import JobListings from '../components/jobListings';

const JobsPage = () => {
  return (
    <>
      <Hero title='Browse Jobs' subtitle='Find your next React position' />
      <JobListings />
    </>
  );
};

export default JobsPage;
