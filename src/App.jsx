import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Benefits from './components/Benefits';
import CourseReviews from './components/CourseReviews';
import StudyGuide from './components/StudyGuide';
import WebFeedback from './components/WebFeedback';
import Registration from './components/Registration';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Problem />
      <Benefits />
      <CourseReviews />
      <StudyGuide />
      <WebFeedback />
      <Registration />
      <Footer />
    </div>
  );
}

export default App;
