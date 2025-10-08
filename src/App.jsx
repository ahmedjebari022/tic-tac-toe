import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


 
export function Board({xIsNext,squares,onPlay}){
 
  const [Winner,sexWinner] = useState(false);
  const winner = calculateWinner(squares);
  let status = winner ? "the winner is :"+winner : xIsNext ? "next player: X" : "next player: O"
  

  function calculateWinner(squares){
    const winnerCombo = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    
    for(let i = 0 ;i < winnerCombo.length; i++){
      const [a,b,c] = winnerCombo[i];
      if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
        return squares[a];
      }
    }
      return null
    }
  


  function handleClick(i){
      if(squares[i] || calculateWinner(squares))
        return;
      const squares_copy = squares.slice();
      squares_copy[i] = xIsNext ? "X" : "O";
      onPlay(squares_copy)
  }
  return (
    <>
    <div className="status">{status}</div>
    <div className='board-row'>
      <Square onClick={()=>handleClick(0)} value={squares[0]} />
      <Square onClick={()=>handleClick(1)} value={squares[1]} />
      <Square onClick={()=>handleClick(2)} value={squares[2]} />
    </div>
    <div className='board-row'>
      <Square onClick={()=>handleClick(3)} value={squares[3]}/>
      <Square onClick={()=>handleClick(4)} value={squares[4]} />
      <Square onClick={()=>handleClick(5)} value={squares[5]} />
    </div>
    <div className='board-row'>
      <Square onClick={()=>handleClick(6)} value={squares[6]} />
      <Square onClick={()=>handleClick(7)} value={squares[7]} />
      <Square onClick={()=>handleClick(8)} value={squares[8]} />
    </div>
    </>
  );
}

export function Square(props){
  const [value,setValue] = useState("")
  
  
  return (
    <>
      <button onClick={props.onClick} className='square'>{props.value}</button>
    </>
  )

}


export default function Game(){


  
  const [history,setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;
  const moves = history.map((squares,index)=>{
    let description;
    if(index > 0){
      description ='Go to move #' + index;
    }else{
      description = 'Go to game start '
    }
    return (
      
        <li key={index}>
          <button onClick={()=>jumpTo(index)}>{description}</button>
        </li>
      
    )
  })

  function jumpTo(index){
    setCurrentMove(index);
    

    

  }

  function handlePlay(currentSquares){
    const nextHistory = [...history.slice(0,currentMove +1),currentSquares];
    
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length -1);
    

    
    
  }
  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}














