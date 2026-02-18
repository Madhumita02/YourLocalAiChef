import './css/ClaudeRecipe.css';
import ReactMarkdown from "react-markdown";


export function ClaudeRecipe(props) {
    return(
            <section className='markdown'>
                <ReactMarkdown>{props.recipe}</ReactMarkdown>
                
            </section>
    )
}