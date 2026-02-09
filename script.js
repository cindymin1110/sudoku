
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const startOfBox = [
        [0, 3, 6],
        [27, 30 , 33],
        [54, 57, 60]
    ];
const puzzle = generatePuzzle();



function shuffle(){
    for(let i = 8; i>=1 ; i--){
        let randomI = Math.floor(Math.random() * (i+1));
        let temp = numbers[i];
        numbers[i] = numbers[randomI];
        numbers[randomI] = temp;
    }
}
function getRow(position){
    return Math.floor(position/9);
}
function getCol(position){
    return position%9;
}

function get3x3Pos(x, row, col){
    let n, i;
    let boxRow = Math.floor(row/3);
    let boxCol = Math.floor(col/3);
    
    n = startOfBox[boxRow][boxCol];
    i = Math.floor(x/3)* 9 + x%3;
   
    return n+i;
}
//row and col are between 0 and 8 inclusive
function isValid(board, row, col, num){
    let result = true;
    for(let x =0; x<9 && result === true ;x++){
        if(board[row*9 + x] === num){
            result = false; 
        }
        else if(board[x*9 + col] === num){
            result = false;
        }
        else if(board[get3x3Pos(x, row, col)] === num){
            result = false;
        }
    }
    return result;
    
}

function fillGrid(board, position){
    if(position === 81){
        return true;
    }else{
        let row = getRow(position);
        let col = getCol(position);
        shuffle();
        for(let i=0;i<9;i++){
            if(isValid(board, row, col, numbers[i])){
                board[position] = numbers[i];
                if(fillGrid(board, position+1)){
                    return true;
                }
                board[position] = 0; 
            }
        }
        return false; 
        
    }
}

function removeCells(board, goal){
    let count = 0;
    while(count<goal){
        let position = Math.floor(Math.random() * 81);
        if(board[position]!==0){
            let temp = board[position];
            board[position] = 0;
            if(countSolution(board, 0, 2)>=2){
                board[position] = temp;
            }else{
                count++; 
            }
        } 
    }
}

function countSolution(board, position, maxCount){
    
    if(position === 81){
        return 1;
    }
    if(board[position]!==0){
        return countSolution(board, position +1, maxCount);
    }
    let solutionCount = 0;
    for(let i=1; i<=9;i++){
        let row = getRow(position);
        let col = getCol(position);
        if(isValid(board, row, col, i)){
            board[position] = i;
            solutionCount += countSolution(board, position + 1, maxCount);
            if(solutionCount >= maxCount){
                return maxCount;
            }
            board[position] = 0;
        }
    }
    return solutionCount;
}


function generatePuzzle(){
    let board = new Array(81).fill(0);
    fillGrid(board, 0);
    removeCells(board, 40);
    return board;
}


const grid = document.getElementById('sudoku-grid');

for(let i=0;i<81;i++){
    const cell = document.createElement('div');
    cell.className = 'cell';
    if(puzzle[i] !== 0){
        cell.textContent = puzzle[i];
        cell.classList.add('fixed');
    } else{
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;

        input.addEventListener('input', function(e){
            const value = e.target.value;
            if(value < '1' || value > '9'){

                e.target.value = '';
            }
            else if(!isValid(puzzle, getRow(i), getCol(i),value)){
                input.style.backgroundColor="red";
            }
        });

        cell.appendChild(input);
        
    }
    grid.appendChild(cell);
    
}

document.getElementById('new-game-btn').addEventListener('click', function(){
    location.reload();
});