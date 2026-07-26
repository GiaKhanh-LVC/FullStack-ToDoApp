import React from "react";

const Header = () => {
    return (
        <div className="space-y-4 text-center">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                To-Do List
            </h1>
            <blockquote className="max-w-xl mx-auto">
                <p className="text-gray-500 italic text-sm md:text-base leading-relaxed">
                    <span className="text-purple-400 text-xl align-top mr-1">“</span>
                    Trên con đường thành công, những người kiên trì không phải là những người không bao giờ thất bại, mà là những người không bao giờ bỏ cuộc.
                    <span className="text-purple-400 text-xl align-bottom ml-1">”</span>
                </p>
            </blockquote>
        </div>
    );
};

export default Header;