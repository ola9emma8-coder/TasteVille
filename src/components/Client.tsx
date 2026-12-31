import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import client from "../assets/client.jpeg";
import client2 from "../assets/client2.jpeg";
import client3 from "../assets/client3.jpeg"
import { useState } from "react";
import Flavors from "./Flavors";

type Critics = {
    image: string,
    name: string,
    comment: string
}

const critics: Critics[] = [
    { image: client, name: "James Smith",
      comment: "Absolutely delicious! The food, the service, the atmosphere - everything was perfect. Highly recommended."
    },
    { image: client2, name: "Emily Johnson",
      comment: "Every dish was full of flavor and beautifully presented. The staff made us feel at home. I can't wait to come back."
    },
    { image: client3, name: "Daniel Carter and Sophia Reed",
      comment: "From the first bite to the last, everything was fresh and perfectly cooked. Great food, warm service, and a lovely atmosphere. A must-try spot."
    }
];

export default function Client(){
    const [index, setIndex] = useState<number>(0)

    const nextImage = () => setIndex((prev) => Math.min(prev + 1, critics.length - 1));
    const prevImage = () => setIndex((prev) => Math.max(prev - 1, 0));

    const current = critics[index];

    return(
        <div className="bg-[#fff5df] w-full">
          <div className="flex flex-col lg:flex-row justify-between gap-4 px-5 md:px-10 lg:px-20 pt-14 lg:pt-20 max-w-7xl mx-auto">
            <motion.h1 initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
            viewport={{once: true, amount: 0.4}}
            className="text-3xl lg:text-4xl font-bold text-[#2a0403]">What Our Client Say</motion.h1>

            <motion.p initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
            viewport={{once: true, amount: 0.4}}
            className="text-[#2a0403] text-md tracking-tight max-w-sm">
                From food to atmosphere, get a true taste of our story. Discover the moments guests love to share.
            </motion.p>
          </div>

          <motion.div initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
          viewport={{amount: 0.2, once: true}}
          className="flex flex-col md:flex-row justify-between gap-10 px-5 md:px-10 lg:px-20 pt-8 max-w-7xl mx-auto overflow-hidden">
              <div className="flex flex-col gap-5 md:mt-5 flex-1 min-w-0">
                  <span className="text-[#2a0403] flex items-center gap-1">
                      <Quote className="fill-[#2a0403]" />
                      <Quote className="fill-[#2a0403]" />
                  </span>

                  <AnimatePresence mode="wait">
                      <motion.div key={index} initial={{opacity: 0, x: 40}}
                      animate={{opacity: 1, x: 0}}
                      exit={{opacity: 0, x: -40}}
                      transition={{duration: 0.5, ease: "easeInOut"}}
                      className="flex flex-col gap-5">
                          <p className="text-lg lg:text-2xl text-[#2a0403] max-w-xl">{current.comment}</p>
                          <div>
                              <h2 className="text-[#2a0403] text-md font-bold">{current.name}</h2>
                              <p className="text-[#2a0403] text-sm">Food Critic</p>
                          </div>
                      </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center gap-2 mt-4 lg:mt-12">
                      <button type="button" onClick={prevImage} aria-label="Previous review"
                      className="w-10 h-10 border border-[#2a0403] rounded-full flex items-center justify-center cursor-pointer">
                          <ArrowLeft className="text-[#2a0403] w-5 h-5" />
                      </button>
                      <button type="button" onClick={nextImage} aria-label="Next review"
                      className="w-10 h-10 border border-[#2a0403] rounded-full flex items-center justify-center cursor-pointer">
                          <ArrowRight className="text-[#2a0403] w-5 h-5" />
                      </button>
                  </div>
              </div>

              <AnimatePresence mode="wait">
                  <motion.img key={index} initial={{opacity: 0, x: 40}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -40}}
                  transition={{duration: 0.5, ease: "easeInOut"}}
                  src={current.image}
                  alt={current.name}
                  className="object-cover w-full h-80 md:w-72 lg:w-90 md:h-100 md:shrink-0 rounded-lg" />
              </AnimatePresence>
          </motion.div>

          <Flavors />
        </div>
    )
}