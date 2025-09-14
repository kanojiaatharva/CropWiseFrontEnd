import React from 'react';
import { Link } from 'react-router-dom';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; linkTo: string }> = ({ icon, title, description, linkTo }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
    <div className="text-green-600 mb-4">{icon}</div>

    <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600 flex-grow">{description}</p>

    <Link to={linkTo} className="text-green-600 hover:text-green-800 font-semibold mt-4 self-start">
      Try now &rarr;
    </Link>
  </div>
);

const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 17l-4 4-1.414-1.414a1 1 0 010-1.414L10 6.414a1 1 0 011.293-.293l1.414 1.414" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const ChatBubbleLeftRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const CalendarDaysIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

const Home: React.FC = () => {
  return (
    <div className="space-y-16">
      <section 

        className="relative bg-cover bg-center text-white py-24 px-4 rounded-lg overflow-hidden" 
        style={{ backgroundImage: `url('/hero-background.jpeg')` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">Smart Crop Advisory System</h1>
          <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto">AI-Powered insights for small and marginal farmers. Increase yield, reduce costs, and grow smarter.</p>
          <Link to="/detect" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300">
            Get Started
          </Link>
        </div>

      </section>

      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Our Features</h2>
          <p className="text-gray-600 mt-2">A complete advisory hub, not just an app.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
                icon={<CameraIcon />} title="AI Crop & Disease Detection"
                description="Snap a photo of your crop for an instant diagnosis, along with treatment and prevention tips." linkTo="/detect"
            />

             <FeatureCard 
                icon={<SparklesIcon />} title="Smart Crop Advisory"
                description="Get recommendations for crops, fertilizers, and pests based on your soil and local weather." linkTo="/advisory"
            />
             <FeatureCard 
                icon={<ChartBarIcon />} title="Market Price Analysis"
                description="Access real-time and forecasted Mandi prices to sell your produce at the right time." linkTo="/prices"
            />
            <FeatureCard 
                icon={<ChatBubbleLeftRightIcon />} title="AI Chat Assistant"
                description="A multilingual farming-focused assistant for your personalized questions and guidance." linkTo="/chat"
            />

             <FeatureCard 
                icon={<BookOpenIcon />} title="Farming Resources"
                description="Extensive access to farming information and resources for learning and studying." linkTo="/resources"
            />
             <FeatureCard 
                icon={<CalendarDaysIcon />} title="Crop Calendar"
                description="Coming soon: Personalized schedules for sowing, irrigation, and harvesting to optimize your workflow." linkTo="#"
            />
        </div>
      </section>
      
       <section className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">How It Works</h2>

          <p className="text-gray-600 mb-12">A simple process to get powerful insights.</p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <div className="flex flex-col items-center max-w-xs text-center"><div className="bg-green-100 text-green-700 rounded-full p-4 mb-3 text-2xl font-bold w-16 h-16 flex items-center justify-center">1</div><h3 className="font-semibold mb-1">Upload Details</h3><p className="text-gray-600 text-sm">Upload a picture of your crop or enter location and soil details.</p></div>
              <div className="text-gray-300 text-2xl hidden md:block">&rarr;</div>
               <div className="flex flex-col items-center max-w-xs text-center"><div className="bg-green-100 text-green-700 rounded-full p-4 mb-3 text-2xl font-bold w-16 h-16 flex items-center justify-center">2</div><h3 className="font-semibold mb-1">AI Analysis</h3><p className="text-gray-600 text-sm">Our AI model analyzes the data, identifying diseases or generating tailored advice.</p></div>
               <div className="text-gray-300 text-2xl hidden md:block">&rarr;</div>
               
              <div className="flex flex-col items-center max-w-xs text-center"><div className="bg-green-100 text-green-700 rounded-full p-4 mb-3 text-2xl font-bold w-16 h-16 flex items-center justify-center">3</div><h3 className="font-semibold mb-1">Get Recommendations</h3><p className="text-gray-600 text-sm">Receive instant, actionable recommendations to improve your crop health and yield.</p></div>
          </div>
       </section>
    </div>
  );
};

export default Home;