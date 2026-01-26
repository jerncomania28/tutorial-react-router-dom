
import WhoAreYou from '../components/WhoAreYou';

function ContactUs() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <h1 className="text-blue-500 text-3xl">Welcome Contact Us!</h1>
      <WhoAreYou name="Mohammed" institution="University of Ilorin" />
    </div>
  );
}

export default ContactUs;
