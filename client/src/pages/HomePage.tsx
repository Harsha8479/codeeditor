import { Link } from "react-router-dom"
import illustration from "@/assets/illustration.svg"
import FormComponent from "@/components/forms/FormComponent"
import { IoCodeSlash, IoMenu, IoClose } from "react-icons/io5"
import { useState } from "react"

function HomePage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-dark">
            {/* Navigation Header */}
            <nav className="border-b border-darkHover bg-darkSecondary px-6 py-4">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <div className="flex items-center gap-2">
                        <IoCodeSlash size={24} className="text-primary" />
                        <span className="text-xl font-bold text-white">Code-Sync</span>
                    </div>
                    
                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                            About
                        </Link>
                        <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                            Contact
                        </Link>
                        <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
                            Login
                        </Link>
                        <Link 
                            to="/signup" 
                            className="rounded-lg bg-primary px-4 py-2 font-semibold text-white transition-all duration-200 hover:bg-primary/90"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-white"
                    >
                        {isMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-darkHover">
                        <div className="flex flex-col gap-4 pt-4">
                            <Link 
                                to="/about" 
                                className="text-gray-300 hover:text-white transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link 
                                to="/contact" 
                                className="text-gray-300 hover:text-white transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <Link 
                                to="/login" 
                                className="text-gray-300 hover:text-white transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Login
                            </Link>
                            <Link 
                                to="/signup" 
                                className="rounded-lg bg-primary px-4 py-2 font-semibold text-white transition-all duration-200 hover:bg-primary/90 text-center"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-16">
                <div className="my-12 flex h-full min-w-full flex-col items-center justify-evenly sm:flex-row sm:pt-0">
                    <div className="flex w-full animate-up-down justify-center sm:w-1/2 sm:pl-4">
                        <img
                            src={illustration}
                            alt="Code Sync Illustration"
                            className="mx-auto w-[250px] sm:w-[400px]"
                        />
                    </div>
                    <div className="flex w-full items-center justify-center sm:w-1/2">
                        <FormComponent />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
