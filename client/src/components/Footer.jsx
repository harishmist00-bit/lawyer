import React from 'react'
import { FaAngleDoubleRight } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Header = () => {
  return (
     <footer className="w-full bg-gradient-to-b from-[#EAFBF0] to-[#FFFFFF] text-gray-800">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-8 flex flex-col items-center">
            <div className="flex items-center space-x-3 mb-6">
              <a href="/" className="inline-block">
                <img src="/images/logo.png" alt="Company Logo" className="h-11"/>
              </a>
            </div>
            <p className="text-center max-w-xl text-base font-normal leading-relaxed">
                Empowering creators worldwide with the most advanced AI content creation tools. Transform your ideas
                into reality.
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-8 list-none">
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        About Me
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Why Choose
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Portfolio
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Success Stories
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Our Team
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Testimonial
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-green-600 transition-colors flex items-center">
                        <FaAngleDoubleRight className="hover:text-green-600" />
                        Contact Us
                    </a>
                </li>
            </ul>
            <div className="flex pt-4 gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                    className="size-9 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-violet-600 transition">
                    <FaFacebookF size={16} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                    className="size-9 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-violet-600 transition">
                    <FaInstagram size={16} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                    className="size-9 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-violet-600 transition">
                    <FaLinkedinIn size={16} />
                </a>
            </div>
        </div>
        <div className="border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-6 py-6 text-center text-base font-normal">
                <a href="https://prebuiltui.com">Prebuiltui</a> ©2026. All rights reserved.
            </div>
        </div>
    </footer>
  )
}

export default Header