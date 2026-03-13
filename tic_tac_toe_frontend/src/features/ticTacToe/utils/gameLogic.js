/**
 * @fileoverview Pure game logic helpers for Tic Tac Toe.
 */

/**
 * Returns all winning line combinations as board indices.
 * @return {!Array<!Array<number>>}
 */
function getWinningLines() {
    return [
        // Rows
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        // Columns
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        // Diagonals
        [0, 4, 8],
        [2, 4, 6],
    ];
}

/**
 * Calculates the winner for a given board.
 * @param {!Array<?string>} squares Board values: 'X', 'O', or null.
 * @return {{winner: (?string), line: (?Array<number>)}} Winner and winning line.
 */
function calculateWinner(squares) {
    const lines = getWinningLines();
    for (const line of lines) {
        const [a, b, c] = line;
        const v = squares[a];
        if (v && v === squares[b] && v === squares[c]) {
            return {winner: v, line};
        }
    }
    return {winner: null, line: null};
}

/**
 * Determines whether the game is a draw (board full, no winner).
 * @param {!Array<?string>} squares Board values.
 * @return {boolean}
 */
function isDraw(squares) {
    const {winner} = calculateWinner(squares);
    if (winner) return false;
    return squares.every((v) => v !== null);
}

export {calculateWinner, getWinningLines, isDraw};
