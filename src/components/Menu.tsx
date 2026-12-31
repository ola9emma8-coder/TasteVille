import { motion } from "motion/react";

import prawn from "../assets/prawn.jpeg";
import chicken from "../assets/chicken.jpeg";
import curry from "../assets/curry.jpeg";
import pizza from "../assets/pizza.jpeg";
import salad from "../assets/salad.jpeg";
import veggie from "../assets/veggie.jpeg";
import thai from "../assets/thai.jpeg";
import beef from "../assets/beef.jpeg";


export default function Menu(){
    const currency = import.meta.env.VITE_CURRENCY
    type Imgdetails = {
        image: string,
        name: string,
        description: string,
        price: string,
    }
    const imgdetails: Imgdetails[] = [
        { image: chicken, name: "Grilled Chicken Alfredo",
          description: "Creamy Alfredo pasta with grilled chicken.", price: "121" },

        { image: pizza, name: "Margherita Pizza",
          description: "Basil & mozzarella pizza.", price: "99" },

        { image: beef, name: "Classic Beef Steak",
          description: "Beef steak with garlic butter.", price: "149" },

        { image: salad, name: "Fresh Garden Salad",
          description: "Fresh garden greens.", price: "59" },

        { image: prawn, name: "Crispy Prawn Fry",
          description: "Crispy fried prawns with spicy sauce.", price: "99" },

        { image: thai, name: "Thai Chicken Soup",
          description: "Creamy alfredo pasta with grilled chicken.", price: "121" },

        { image: curry, name: "Butter Chicken Curry",
          description: "Creamy spiced chicken curry", price: "118" },

        { image: veggie, name: "Veggie Dumplings",
          description: "Steamed or fried veggie dumplings", price: "91" },
    ];

    const scrollToReservations = () => {
      const reservation = document.getElementById("contact");
      reservation?.scrollIntoView({ behavior: "smooth" })
    }

    return(
        <div id="menu" className="bg-[#2a0403] w-full px-5 md:px-10 lg:px-20 py-14 lg:py-24 overflow-hidden">

          <motion.h1 initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
          viewport={{amount: 0.5, once: true}}
          className="text-center text-white font-bold text-2xl md:text-4xl 2xl:text-5xl">
            Our Signature Menu
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-10 lg:mt-16 max-w-6xl mx-auto">
             {imgdetails.map((imgdetail, index) => (
               <motion.div key={index} initial={{opacity: 0, x: 50}}
               whileInView={{opacity: 1, x: 0}}
               transition={{duration: 0.5, delay: (index % 2) * 0.2, ease: "easeInOut"}}
               viewport={{amount: 0.4, once: true}}
               className="flex items-center gap-3 sm:gap-5 border-b border-dashed border-gray-200 pb-4">
                  <img src={imgdetail.image} alt={imgdetail.name}
                  className="w-20 h-20 sm:w-35 sm:h-25 shrink-0 border rounded border-white object-cover" />
                  <div className="flex flex-1 min-w-0 justify-between items-start gap-3">
                      <div className="flex flex-col gap-1 min-w-0">
                        <h2 className="text-white text-sm sm:text-base font-bold">{imgdetail.name}</h2>
                        <p className="text-white text-xs">{imgdetail.description}</p>
                      </div>
                      <p className="text-white text-sm sm:text-base font-bold shrink-0">{currency}{imgdetail.price}</p>
                  </div>
               </motion.div>
             ))}
          </div>

          <motion.button type="button" onClick={scrollToReservations}
          initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: "easeInOut", delay: 0.2}} viewport={{amount: 0.4, once: true}}
          className="px-5 py-3 mt-10 bg-[#bd3c2a] block mx-auto text-white text-center
          font-bold rounded-lg cursor-pointer">
            Reserve a Table
          </motion.button>
        </div>
    )
}