

import WhoAreYou from '../components/WhoAreYou';

function About() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <h1 className="text-blue-500 text-3xl">Welcome About!</h1>

      <WhoAreYou name="Olayemi" institution="University of Lagos" />
    </div>
  );
}

export default About;
