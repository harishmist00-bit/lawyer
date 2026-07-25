import React from 'react'

const Header = () => {

   const features = [
        {
            title: "Grow Your Traffic",
            description: "Boost your website traffic, sales, visits and overall product revenue.",
            image: "/images/logo.png",
            alt: "graph",
            hasTrending: true,
            imageClass: "max-w-56"
        },
        {
            title: "Team-Friendly Structure",
            description: "Organize components, variants and layouts that works perfectly for teams.",
            image: "/images/logo.png",
            alt: "dash",
            hasTrending: false,
        },
        {
            title: "Seamless Integration",
            description: "Works effortlessly with React, Next.js, Vue and modern technologies.",
            image: "/images/logo.png",
            alt: "socialCircle",
            hasTrending: false,
            imageClass: "max-w-60"
        }
    ]
    
  return (
    <>
            <style>
                {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
                    *{
                        font-family: "Poppins", sans-serif;
                    }
                `}
            </style>

            <section className='bg-black pt-4 px-4 pb-12'>
                <div className='flex items-center flex-col justify-center text-center'>
                    <h1 class="text-white text-3xl md:text-4xl font-semibold text-gray-800 pb-2 text-center pt-4 mb-2">Our Portfolio</h1>
                    <p className='text-base text-white/80 max-w-4xl mt-2'>Our Tailwind CSS components help you ship beautiful interfaces without reinventing the wheel. Our Tailwind CSS components help you ship beautiful interfaces without reinventing the wheel.</p>
                    <div className='w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6'>

                        {features.map((feature, index) => (
                            <div key={index} className='bg-neutral-900 border border-neutral-800 rounded-2xl hover:-translate-y-3 transition duration-300 p-6 flex flex-col border border-gray-500'>
                                {feature.hasTrending && (
                                    <div className='bg-[#262626] px-2 py-1 rounded-full flex items-center gap-1.5 w-fit ml-auto mb-4'>
                                        
                                    </div>
                                )}
                                <div className={`flex-1 flex items-center justify-center ${feature.imageContainerClass}`}>
                                    <img className={`w-full object-contain h-11 filter brightness-0 invert ${feature.imageClass}`} src={feature.image} alt={feature.alt} />
                                </div>
                                <h3 className='text-lg font-medium text-white mt-8 text-left'>{feature.title}</h3>
                                <p className='text-base text-white/70 mt-2 text-left max-w-2xs mb-4'>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
  )
}

export default Header