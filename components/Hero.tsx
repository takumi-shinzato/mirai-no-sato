import React from "react";

export const Hero = () => {
    return (
        <div className="relative w-full">
            {/* Background Image Container */}
            <div className="relative h-[500px] md:h-[900px] w-full overflow-hidden">
                <img
                    src="/images/mv.jpg"
                    alt="Caregiver and senior pointing to the future"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>

                {/* Vertical Slogan */}
                <div className="absolute top-32 md:top-40 right-20 md:right-48 lg:right-64 xl:right-80 z-10">
                    <h1 className="flex flex-row-reverse gap-4 md:gap-6 font-serif text-2xl md:text-3xl lg:text-4xl text-white font-bold tracking-widest leading-loose drop-shadow-lg [text-shadow:1px_1px_3px_rgba(0,0,0,0.3),0_0_6px_rgba(0,0,0,0.2)]">
                        <span className="writing-vertical-rl whitespace-nowrap">
                            未来永劫、いつまでも
                        </span>
                        <span className="writing-vertical-rl whitespace-nowrap">
                            あなたの第２の家で
                        </span>
                        <span className="writing-vertical-rl whitespace-nowrap">
                            あれるように
                        </span>
                    </h1>
                </div>
            </div>
        </div>
    );
};
