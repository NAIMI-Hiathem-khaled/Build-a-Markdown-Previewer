
    marked.setOptions({
        breaks :true 
    })
    const renderer =new marked.Renderer();
    function App(){
        const [text ,setText] =React.useState("")
        return(
        
        <div className="main">
        <div className="text-center px-4">
            <br />
             <h1 className="maine_H1">Build a Markdown Previewer</h1>
             <br></br>
             <br></br>
           
    <h3 id="but">Editor</h3>
    <textarea  name="text" id="editor" rows="10" value={text}
    onChange={(e)=>setText(e.target.value)}
    />
    <h3 id="but" >output</h3>
    <Preview markdown={text} id="preview"   />

        </div>
        </div>
        

        );
        function Preview({markdown}){
            return(
            <div className="boxm">
            <div id="result" dangerouslySetInnerHTML={{
                __html: marked(markdown,{renderer :renderer}),
            }}>

</div>

            </div>)
        }
    } 
    ReactDOM.render(<App />,document.getElementById('root'));