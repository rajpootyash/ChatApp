import { Routes,Route } from "react-router-dom";
import CTASection from "./component/MainComponent/CTASection";
import FeaturesSection from "./component/MainComponent/FeaturesSection";
import Footer from "./component/MainComponent/Footer";
import Header from "./component/MainComponent/Header";
import HeroSection from "./component/MainComponent/HeroSection";
import LogIn from "./component/MainComponent/Login";
import ThemeProvider from "./component/Theme/ThemeProvider"

import Homelayout from "./component/Layout/Homelayout";


const App = () => {
  return (
    <ThemeProvider>
    <Routes>
    <Route path="/" element={<Homelayout></Homelayout>}>
    <Route path="/home" element={<HeroSection></HeroSection>}></Route>
    <Route path="/" element={<HeroSection />}></Route>
    <Route path="/login" element={ <LogIn></LogIn>}></Route>
   <Route path="/Features" element={   <FeaturesSection />}></Route>
   <Route path="/Pricing" element={   <CTASection />}></Route>
    <Route path="/signup" element={ <LogIn></LogIn>}></Route>
  
    
    


    </Route>
  
      {/* <div className="min-h-screen pt-16 font-sans 
                      bg-background-light dark:bg-gray-900 
                      transition-colors duration-500">
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
          <CTASection />
          <LogIn></LogIn>
        </main>
        <Footer />
      </div> */}
    </Routes>
    </ThemeProvider>
  );
};
export default App