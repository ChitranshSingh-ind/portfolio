import React from "react";
function Intro() {
    return(
        <div className="flex items-center justify-center flex-col text-center pt-20 pb-6">
            <h1 className="text-4xl md:text-7xl  mb-1 md:mb-3 font-bold sm:text-2xl sm:mb-0">Chitransh Singh</h1>
            <p className="text-base md:text-xl mb-3 font-medium sm:text-sm sm:mb-1 text-gruvbox-light-fg-muted dark:text-gruvbox-fg-muted">Systems Engineer | Student | Software Engineer</p>
            <p className="text-sm max-w-xl md:text-xl mb-3 font-bold sm:text-sm sm:mb-1">Hi, I am a highschool student from India and a developer, I have background in system programming languages like C/C++, Rust I also make desktop apps in python PyQt6, I also do Competetive Programming, I am also a GNU/linux enthusiast and currently doing open-sourced as well as properitary projects<br />
            I am also a currently trying out programming using AI tools like antigravity and github copilot my github is{' '}
            <a href="https://github.com/ChitranshSingh-ind" 
            target="_blank"
            className="text-gruvbox-light-aqua dark:text-gruvbox-aqua hover:text-gruvbox-light-yellow dark:hover:text-gruvbox-yellow hover:underline underline-offset-2 decoration-1 decoration-gruvbox-light-orange dark:decoration-gruvbox-orange"
            rel="noreferrer noopener">here</a>
            {' '}since I am not a very big developer, my projects don't have much stars but they are still good</p>
        </div>
    )
}
export default Intro;