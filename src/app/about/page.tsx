import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Me",
    description: "Learn more about Jigar Veera"
}

const About = () => {
    return (
        <main>
            <h1>Welcome to about page</h1>
            <p>Creating my first route based pages in nextjs</p>
        </main>
    )
} 

export default About;