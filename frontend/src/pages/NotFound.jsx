import React from "react";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center bg-slate-50">
            <img src="404-notfound.png"
                alt="404 Not Found"
                className="max-w-full mb-6 w-96 " />

            <p className="text-xl font-semibold text-gray-700 mb-4">Oops! The page you are looking for does not exist.</p>

            <a href="/" className="inline-block px-6 py-3 mt-6 font-medium text-white transition shadow-md bg-primary rounded-2xl hover:bg-primary-dark">
                Go back home
            </a>
        </div>);
}

export default NotFound;