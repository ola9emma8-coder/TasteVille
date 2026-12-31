import { motion } from "motion/react";
import story from "../assets/story.jpeg";
import story2 from "../assets/story2.jpeg";
import story3 from "../assets/story3.jpeg";
import story4 from "../assets/story4.jpeg";
import { ArrowRight, type LucideIcon } from "lucide-react";


export default function Stories(){

  type Stories = {
    image: string,
    heading: string,
    date: string,
    text: string,
    further: string,
    icon : LucideIcon
  }

   const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

   const stories: Stories[] = [
    { image: story2, date: today,
      heading: "Must-Try Dishes This Season",
      text: "Explore the dishes people that can't stop talking about, a short pick of what's most loved this week.",
      further: "Read More", icon: ArrowRight
    },

    { image: story3, date: today,
      heading: "Inside Our Kitchen",
      text: "A behind-in-scenes look at how we prepare meals with passion and precision.",
      further: "Read More", icon: ArrowRight
    },

    { image: story4, date: today,
      heading: "Smart Tips for Better Dining",
      text: "Get to know the chefs behind your favorite meals, their passion brings creativity to every plate.",
      further: "Read More", icon: ArrowRight
    },

   ];

    return(
        <div className="bg-[#fff5df] w-full px-5 md:px-10 py-14 lg:py-24">
            <motion.h1 initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
            viewport={{amount: 0.5, once: true}}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2a0403] text-center tracking-wide lg:tracking-[0.13em]">
             Recent Food Stories
            </motion.h1>

            <motion.p initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut", delay: 0.5}}
            viewport={{amount: 0.5, once: true}}
            className="text-[#2a0403] text-center tracking-tighter mt-3 max-w-md mx-auto">
               Get behind-the-scenes insights from our chefs, explore short, flavorful blogs made just for you.
            </motion.p>

            <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-8 xl:gap-5 pt-8">
                <div className="flex flex-col gap-5 w-full max-w-2xl xl:w-90 xl:shrink-0">
                    <motion.img initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut"}}
                    viewport={{amount: 0.4, once: true}}
                    src={story}
                    alt="Healthy eating tips" className="w-full h-56 sm:h-80 object-cover rounded-lg" />
                    <motion.div initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut", delay: 0.6}}
                    viewport={{amount: 0.4, once: true}}
                    className="flex flex-col">
                        <p className="text-[#2a0403] text-sm tracking-tight">{today}</p>
                        <h2 className="text-[#2a0403] text-lg font-bold">
                            Healthy & Delicious Eating Tips
                        </h2>
                        <p className="text-[#2a0403] text-sm tracking-tighter">
                            Discover simple ways to make your meals healthier, enjoy nutrition without losing the flavors to love.
                        </p>
                        <h2 className="text-[#2a0403] font-bold text-lg flex items-center gap-2 mt-5">
                            Read More <ArrowRight className="text-[#2a0403] w-5 h-5" />
                        </h2>
                    </motion.div>
                </div>

                <div className="flex flex-col gap-8 sm:gap-4 w-full max-w-2xl">
                    {stories.map((item, index) => (
                        <motion.div initial={{opacity: 0, y: 50}}
                        whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeInOut", delay: index * 0.3}}
                        viewport={{amount: 0.4, once: true}}
                        key={index} className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <img src={item.image} alt={item.heading}
                            className="w-full h-48 sm:w-53 sm:h-40 sm:shrink-0 object-cover rounded-lg" />
                            <div className="flex flex-col min-w-0">
                              <p className="text-[#2a0403] text-sm tracking-tight">{item.date}</p>
                              <h2 className="text-[#2a0403] text-lg font-bold">{item.heading}</h2>
                              <p className="text-[#2a0403] text-sm tracking-tight">{item.text}</p>
                              <h2 className="text-[#2a0403] font-bold text-lg flex items-center gap-2 mt-3">
                                  {item.further} <item.icon className="w-5 h-5 text-[#2a0403]" />
                              </h2>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}