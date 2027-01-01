import React from "react";
import Title from './title.jsx';
function Contact() {
    return (
        <div className="flex flex-col mb-10 mx-auto">
            <div className="flex justify-center items-center">
                
                <form
                    action="https://forminit.com/f/0mc21aeikdx"
                    method="POST"
                    className="flex flex-col w-full md:w-7/12">
                        <Title>Contact Me</Title>
                    <input
                        type="text"
                        name="fi-sender-fullName"
                        placeholder="Enter your name"
                        className="p-2 mb-5 bg-gruvbox-light-bg-hard dark:bg-gruvbox-bg-hard border-2 border-gruvbox-light-border dark:border-gruvbox-border rounded-md text-gruvbox-light-fg dark:text-gruvbox-fg placeholder:text-gruvbox-light-fg-muted dark:placeholder:text-gruvbox-fg-muted focus:outline-none focus:border-gruvbox-light-blue dark:focus:border-gruvbox-yellow"
                    />
                    <input
                        type="email"
                        name="fi-sender-email"
                        placeholder="Enter your email"
                        className="p-2 mb-5 bg-gruvbox-light-bg-hard dark:bg-gruvbox-bg-hard border-2 border-gruvbox-light-border dark:border-gruvbox-border rounded-md text-gruvbox-light-fg dark:text-gruvbox-fg placeholder:text-gruvbox-light-fg-muted dark:placeholder:text-gruvbox-fg-muted focus:outline-none focus:border-gruvbox-light-blue dark:focus:border-gruvbox-yellow"
                    />
                    <textarea
                        name="fi-text-message"
                        placeholder="Enter your message"
                        rows="10"
                        className="p-2 bg-gruvbox-light-bg-hard dark:bg-gruvbox-bg-hard border-2 border-gruvbox-light-border dark:border-gruvbox-border rounded-md text-gruvbox-light-fg dark:text-gruvbox-fg placeholder:text-gruvbox-light-fg-muted dark:placeholder:text-gruvbox-fg-muted focus:outline-none focus:border-gruvbox-light-blue dark:focus:border-gruvbox-yellow mb-4"
                    ></textarea>
                    <button
                        type="submit"
                        className="text-center inline-block px-8 py-3 w-max text-base font-medium rounded-md text-gruvbox-light-bg-hard bg-gruvbox-light-green hover:bg-gruvbox-light-yellow dark:bg-gruvbox-green dark:text-gruvbox-bg-hard dark:hover:bg-gruvbox-yellow drop-sadow-md">
                        Work With Me
                    </button>
                </form>
            </div>
        </div>
    )
}
export default Contact;