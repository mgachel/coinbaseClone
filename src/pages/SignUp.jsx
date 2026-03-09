import hero from '../assets/coinbaseLogo.svg';

function SignUp() {
    return (
        <section className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className="w-full px-4 sm:px-8 py-4">
                <div className="flex items-center">
                    <img src={hero} alt="coinbase logo" className="w-[36px]" />
                </div>
            </nav>

            <div className="flex items-center justify-center mt-8 sm:mt-16 px-4 sm:px-6">
                <div className="w-full max-w-[400px] flex flex-col">

                    <h1 className="text-3xl font-semibold text-gray-900 mb-2">Create your account</h1>
                    <p className="text-gray-500 text-sm mb-8">
                        Access all that Coinbase has to offer with a single account.
                    </p>


                    <label className="text-sm font-semibold text-gray-900 mb-1">Email</label>
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="border border-gray-300 rounded-lg px-4 py-3 w-full mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />


                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-semibold w-full mb-6">
                        Continue
                    </button>

                    
                    <div className="flex items-center mb-6">
                        <div className="flex-1 border-t border-gray-200"></div>
                        <span className="px-4 text-gray-400 text-xs uppercase">or</span>
                        <div className="flex-1 border-t border-gray-200"></div>
                    </div>

                    <button className="bg-gray-100 hover:bg-gray-200 text-black px-6 py-3 rounded-full font-semibold text-sm w-full mb-3 flex items-center justify-center gap-3">
                        <span className="text-base">G</span>
                        Sign up with Google
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-black px-6 py-3 rounded-full font-semibold text-sm w-full mb-6 flex items-center justify-center gap-3">
                        <span className="text-base"></span>
                        Sign up with Apple
                    </button>


                    <p className="text-center text-sm font-semibold text-gray-900 mb-4">
                        Already have an account?{' '}
                        <a href="#" className="text-blue-600 hover:underline">Sign In</a>
                    </p>

                    <p className="text-center text-xs text-gray-400 leading-relaxed">
                        By creating an account you certify that you are over the age of 18 and agree to our{' '}
                        <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a> and{' '}
                        <a href="#" className="text-blue-600 hover:underline">Cookie Policy</a>.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default SignUp;