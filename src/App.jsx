import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import CourseSpinner from './components/CourseSpinner';
import Registration from './components/Registration';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Problem />
      <Benefits />
      <Testimonials />
      <CourseSpinner />
      <Registration />
      <Footer />
    </div>
  );
}

export default App;
