import { useState } from "react"
import axios from "axios"
import Markdown from 'react-markdown'

function App() {
  const [question,setQuestion] = useState("");
  const [ansArray,setAnsArray] = useState([]);

  const handle = (e)=>{
    e.preventDefault();
    if(question !==""){
      setAnsArray((pre)=>[...pre,question]);
      setQuestion("");

    axios.post('http://localhost:8000/ask',{question})
    .then((res)=>res.data)
    .then((finalRes)=>{
      console.log(finalRes);
      if(finalRes._status){
        setAnsArray((pre)=>[...pre,finalRes.textcontent]);
      }
    });
    }
  }

  const prin = (data,index)=>{
    if(index %2 ===0){
      return (
          <div key={index} className="mb-4 text-right">
            <div className="inline-block bg-blue-500 text-white p-3 rounded-lg">
              {data}
            </div>
          </div>
          );
    }
      return (
        <div key={index} className="mb-4 text-left">
          <div className="inline-block bg-gray-200 p-3 rounded-lg">
            <Markdown>{data}</Markdown>
          </div>
        </div>
      )
    
  }
  return (
    <>
      <div>
        <form onSubmit={handle} action="" className='shadow-lg p-4'>
          <textarea value={question} onChange={(e)=>setQuestion(e.target.value)} id="" className='w-[50%] p-3 h-[200px] border-1' placeholder="ask you problem"></textarea>
          <button className='bg-[red] text-white w-[10%]'>Create </button>
        </form>

        <div className='border-l-1 border-[#ccc]'>
          <div className='h-[600px] overflow-y-scroll p-3'>
            {
            ansArray.map((data,index)=> prin(data,index))
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default App
