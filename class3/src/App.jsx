//import React from 'react'
//import { useReducer } from 'react';

//const App = () => {
  //function reducer(state,action){
    //if(action.type=="inc"){
     // return state+1;
    //}
    //else if(action.type=="d"){
      //return state-1;
    //}
    //else if(action.type=="res"){
      //return 0;
    //}
    //else{
      //return state;
    //}

    //}
  //let [state,dispatch]= useReducer(reducer,0)


  

  //return (
    //<div>
      //<h2>{state}</h2>
      //<button onClick={()=>dispatch({type:"inc"})}>add</button>
      //<button onClick={()=>dispatch({type:"d"})}>sub</button>
      //<button onClick={()=>dispatch({type:"res"})}>res</button>

   // </div>
  //)
//}

//export default App


//import React from 'react'
//import { useState } from 'react'

//const App = () => {
//  let [todo,setTodo] =useState("")
  // let [tasks,setTasks] =useState([])

 //  function addtodo(){
//    if(todo.trim()==" "){
  //    return ;
    //}
    //setTasks([...tasks, todo]);
    //setTodo("")



   //} 
  //return (
   // <div>
     // <input
      //type='text'
  //    value={todo}
    //  onChange={(e)=>setTodo(e.target.value)}/>
      //<button onClick={addtodo}>add </button>
  //    <ul>
    //    {tasks.map((item,index)=>(
      //    <li key={index}>{item}</li>

        //))}
  //    </ul>
   
  //  </div>
  //)
//}

//export default App

import React from 'react'
import { useReducer } from 'react'

const App = () => {
  const data={
    input:" ",
    list:[]
  }
  function reducer(state,action){ 
    if(action.type=="inp"){
      return {
        ...state,
      input:action.payload

      }
      
    }
    else if(action.type=="add"){
      return{
        ...state,
        list:[...state.list,state.input],
        input:""
      }
    }
    else if(action.type=="del"){
      return {
        ...state,
        list:state.list.filter((_,id)=>
          
          id!==action.payload

        )

      }



    }
    
    return state;
    


  }
  let [state,dispatch ]=useReducer(reducer,data)
  return (
    <div>
      <input onChange={(e)=>dispatch({type:"inp",payload:e.target.value})}/>
      <button onClick={()=>dispatch({type:"add"})}>add</button>
      

      
      {
        state.list.map((a,id)=>{
          return (<>
          <li onClick={()=>{
            dispatch({type:"del",payload:id})
          }}>{a} </li></>)
        })
      }

    </div>
  )
}

export default App


