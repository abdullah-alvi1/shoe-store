import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero.jsx';
import Cards from '../components/Cards.jsx';



const LandingPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="  bg-gray-50"
    >
    
<Hero />
       
      <Cards />
     


    </motion.div>
  );
}

export default LandingPage;