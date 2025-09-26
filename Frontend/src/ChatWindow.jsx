import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState } from "react";
import {RotateLoader} from "react-spinners";

function ChatWindow(){
    const {prompt, setPrompt, reply, setReply, currThreadId} = useContext(MyContext); 
    const [loading, setLoading] = useState(false);

    

    const getReply = async () => {
        console.log("message" , prompt, "threadId" , currThreadId, reply);
        setLoading(true);
        const options = {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try{
            const response = await fetch("http://localhost:8080/api/chat", options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);

        } catch(err){
            console.log(err);
        }
    }
    setLoading(false);
    
    return (
        <div className = "chatWindow">
            <div className = "navbar">
                <span>InfiGPT &nbsp; <i className ="fa-solid fa-chevron-down"></i> </span>
                <div className="userIconDiv">
                    <span className = "userProfileIcon"><i className ="fa-solid fa-user"></i> </span>
                </div>
            </div>
            
            <Chat></Chat>
            <RotateLoader color = "#fff" loading = {loading}>

            </RotateLoader>

            <div className="chatInput">
                <div className="inputBox">

                    <input placeholder = "Ask anything"
                    value = {prompt}
                    onChange = {(evnt) => setPrompt(evnt.target.value)}
                    onKeyDown = {(evnt) => evnt.key === 'Enter'? getReply() : ''}>       
                    </input>

                    <div id = "submit" onClick = {getReply}>
                        <i className ="fa-solid fa-square-arrow-up-right"></i></div>
                </div>
                <p className = "info"> 
                    InfiGPT can make mistakes. Check important. See cookie preferences.
                </p>
            </div>
        </div>

    );        
}


export default ChatWindow;