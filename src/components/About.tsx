import { motion, useInView } from "motion/react";
import skewers from "../assets/skewers.jpeg";
import women from "../assets/women.jpeg"
import { useEffect, useRef, useState } from "react";

export default function About(){

    const [years, setYears] = useState<number>(0);
    const [exp, setExp] = useState<number>(0);

    const ref = useRef(null);
    const inView = useInView(ref, {once: true, amount: 0.5})

    useEffect(() => {
        if(!inView) return;
        const interval = setInterval(() => {
            setYears((prev) => (prev < 40 ? prev + 1 : prev));
            setExp((prev) => (prev < 50 ? prev + 1 : prev));
        }, 80);
        return () => clearInterval(interval)
    }, [inView]);

    const images = [
        {image: skewers, style: "lg:-translate-y-10 xl:-translate-y-20"},
        {image: women, style: ""}
    ];

    const details = [
        { value: `${years}+`, text: "Years of Experience" },
        { value: `${exp}k+`, text: "Happy customers" }
    ];

    return(
        <div id="about" className="bg-[#fff5df] w-full px-5 md:px-10 lg:px-20 py-14 lg:py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <motion.h1 initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, ease: "easeIn"}}
                    viewport={{once: true, amount: 0.5}}
                    className="text-sm font-bold text-[#2a0403] underline">About Us</motion.h1>

                    <motion.p initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}} transition={{duration: 0.7, ease: "easeIn"}}
                    viewport={{once: true, amount: 0.5}}
                    className="text-xl md:text-2xl xl:text-3xl font-bold text-[#2a0403] max-w-2xl">
                        We believe great food brings people together, our chefs blend authentic
                        recipes with modern flavors to create dishes that delight every plate.
                    </motion.p>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-20 pt-10 lg:pt-16">
                    <div className="grid grid-cols-2 items-center gap-3 md:gap-5 w-full max-w-lg lg:w-1/2 lg:shrink-0">
                        {images.map((image, index) => (
                            <motion.div key={index} className={image.style}>
                                <motion.img src={image.image}
                                initial={{opacity: 0, y: 50}} whileInView={{opacity: 1, y: 0}}
                                transition={{duration: 0.8, ease: "easeInOut"}}
                                viewport={{once: true, amount: 0.5}}
                                alt="Food and dining at TasteVille"
                                className="w-full aspect-[6/7] object-cover rounded-lg" />
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex flex-col gap-10 xl:gap-32 w-full max-w-lg">
                        <motion.h2 initial={{opacity: 0, y: 50}}
                        whileInView={{opacity: 1, y: 0}} transition={{duration: 0.8, ease: "easeInOut"}}
                        viewport={{amount: 0.5, once: true}}
                        className="text-[#2a0403] text-sm tracking-tight">
                            Whether you're stopping by for a quick meal or celebrating a special moment
                            we're here to give you comfort, flavor, and a warm dining experience you'll appreciate.
                        </motion.h2>

                        <div ref={ref} className="flex items-start gap-8 md:gap-15">
                            {details.map((detail, index) => (
                                <motion.div initial={{opacity: 0, scale: 0.5}}
                                whileInView={{opacity: 1, scale: 1}}
                                transition={{duration: 0.5, ease: "easeInOut", delay: index * 0.3}}
                                viewport={{once: true}}
                                key={index}
                                className="flex flex-col gap-1">
                                    <p className="text-[#2a0403] font-bold text-3xl md:text-4xl">{detail.value}</p>
                                    <p className="text-[#2a0403] font-bold text-sm">{detail.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}