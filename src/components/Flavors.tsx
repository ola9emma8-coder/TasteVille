import { AnimatePresence, motion } from "motion/react";

import prawn from "../assets/prawn.jpeg";
import chicken from "../assets/chicken.jpeg";
import curry from "../assets/curry.jpeg";
import pizza from "../assets/pizza.jpeg";
import salad from "../assets/salad.jpeg";
import veggie from "../assets/veggie.jpeg";
import thai from "../assets/thai.jpeg";
import beef from "../assets/beef.jpeg";
import { useEffect, useState } from "react";

const images = [chicken, curry, beef, thai, veggie, salad, pizza, prawn];
const tcs: string[] = [thai, curry];
const pps: string[] = [pizza, prawn];

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeInOut" as const, delay },
    viewport: { amount: 0.3, once: true },
});

export default function Flavors(){
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
             setIndex((prev) => (prev + 1) % images.length)
        }, 3000);
        return () => clearInterval(timer)
    }, [])
    const current = images[index]

    return(
        <div id="flavor" className="pt-14 lg:pt-25 pb-14 lg:pb-24 px-5 md:px-10">
          <motion.h1 {...fadeUp(0)}
          className="text-center text-[#2a0403] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide lg:tracking-[0.15em]">
            Flavors You Can See & Feel
          </motion.h1>

          <motion.p {...fadeUp(0.5)}
          className="text-center text-[#2a0403] text-md tracking-tighter pt-5 max-w-xl mx-auto">
            Get a closer look at our dishes, ambience, and dining experience, every moment reflects flavor, comfort, and craftmanship.
          </motion.p>

          {/* Phones and tablets: 2-column grid. Large screens: your 5-column row */}
          <div className="grid grid-cols-2 gap-2 items-center pt-8 max-w-2xl mx-auto lg:flex lg:max-w-[1360px]">

            <motion.img {...fadeUp(0.2)} src={veggie} alt="Veggie dish"
            className="order-3 lg:order-none w-full min-w-0 lg:flex-[13] aspect-[13/14] object-cover rounded-lg lg:mt-10" />

            <div className="order-2 lg:order-none flex flex-col gap-2 min-w-0 lg:flex-[10]">
              {tcs.map((tc, i) => (
                  <motion.img {...fadeUp(i * 0.3)} key={tc} src={tc} alt="Featured dish"
                  className="w-full aspect-[5/4] object-cover rounded-lg"/>
              ))}
            </div>

            <div className="order-1 lg:order-none col-span-2 relative w-full min-w-0 lg:flex-[20] aspect-square">
              <AnimatePresence mode="wait">
                <motion.img key={index} initial={{opacity: 0, scale: 0.9}}
                animate={{opacity: 1, scale: 1}}
                transition={{duration: 0.5, ease: "easeInOut", delay: 0.1}}
                exit={{opacity: 0, scale: 0.9}}
                src={current} alt={`Dish ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover rounded-lg" />
              </AnimatePresence>
            </div>

            <div className="order-2 lg:order-none flex flex-col gap-2 min-w-0 lg:flex-[10]">
              {pps.map((pp, i) => (
                  <motion.img {...fadeUp(i * 0.3)} key={pp} src={pp} alt="Featured dish"
                  className="w-full aspect-[5/4] object-cover rounded-lg" />
              ))}
            </div>

            <motion.img {...fadeUp(0.4)} src={beef} alt="Beef dish"
            className="order-3 lg:order-none w-full min-w-0 lg:flex-[13] aspect-[13/14] object-cover rounded-lg lg:mt-10" />

          </div>
        </div>
    )
}