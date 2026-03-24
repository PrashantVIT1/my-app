import React, {useState} from 'react'



export default function Textform(props) {
    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase!", "success");
    }
    const handleLowClick = ()=>{
        // console.log("Uppercase was clicked" + text);
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase!", "success");
    }
    
    const handleOnChange = (event)=>{
        // console.log("On change");
        setText(event.target.value);

    };
    const handleClearTextClick = ()=>{
      setText("");
      props.showAlert("Text cleared", "success");
    };
    const handleExtraSpaces = () => {
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "));
      props.showAlert("Extra spaces has been removed", "success");
    };

    const [text, setText] = useState('');
    // text ="new text"; //wrong way to change the state
    // setText("new text"); //Correct way to change the state

  return (
    <>
    <div className="container" style={{color: props.mode==='dark'?'white':'#113233'}}>
        <h1>{props.heading}</h1>
            <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode=='dark'?'white':'#113233'}}
            id="mybox" rows="10"></textarea>
        </div>
      <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uppercase</button>
      <button className="btn btn-primary mx-1" onClick={handleLowClick}>Convert to lowercase</button>
      <button className="btn btn-primary mx-1" onClick={handleClearTextClick}>Clear Text</button>
      <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
    </div>
    <div className="container my-3" style={{color: props.mode==='dark'?'white':'#113233'}}>
        <h2>Your text summary</h2>
        <p>{(text.split(/[ ]+/)[0]!="")?text.split(/[ ]+/).length-1:0} words and {text.split(/[ ]+/).join("").length} characters</p>
        <p>{0.008 * text.split(/[ ]+/).length} Minute read max</p>
        <h2>Preview</h2>
        <p>{text.lenght>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}
