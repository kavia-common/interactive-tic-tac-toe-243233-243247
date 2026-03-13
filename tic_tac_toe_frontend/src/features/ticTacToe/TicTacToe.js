/**
 * @fileoverview Main Tic Tac Toe feature (game state + UI composition).
 */

import React, {useMemo, useState} from 'react';
import Board from './components/Board';
import {calculateWinner, isDraw} from './utils/gameLogic';

const EMPTY_BOARD = Array(9).fill(null);

/**
 * @return {JSX.Element}
 */
function TicTacToe() {
    const [squares, setSquares] = useState(EMPTY_BOARD);
    const [xIsNext, setXIsNext] = useState(true);

    const result = useMemo(() => calculateWinner(squares), [squares]);
    const winner = result.winner;
    const winningLine = result.line;
    const draw = useMemo(() => isDraw(squares), [squares]);

    const gameOver = Boolean(winner) || draw;

    const statusText = useMemo(() => {
        if (winner) return `Winner: ${winner}`;
        if (draw) return 'Draw: no more moves';
        return `Next player: ${xIsNext ? 'X' : 'O'}`;
    }, [winner, draw, xIsNext]);

    /**
     * Handles selecting a square.
     * @param {number} index
     */
    function handlePlay(index) {
        if (gameOver) return;
        if (squares[index]) return;

        const next = squares.slice();
        next[index] = xIsNext ? 'X' : 'O';

        setSquares(next);
        setXIsNext(!xIsNext);
    }

    /**
     * Resets the game to initial state.
     */
    function handleRestart() {
        setSquares(EMPTY_BOARD);
        setXIsNext(true);
    }

    return (
        <main className="ttt" aria-label="Tic Tac Toe game">
            <header className="ttt-header">
                <div className="ttt-badge" aria-hidden="true">
                    8-BIT
                </div>
                <h1 className="ttt-title">Tic Tac Toe</h1>
                <p className="ttt-subtitle">Local two-player. Take turns. First to 3 wins.</p>
            </header>

            <section className="ttt-surface" aria-label="Game area">
                <div className="ttt-status" role="status" aria-live="polite">
                    <span className="ttt-status__label">Status</span>
                    <span className="ttt-status__value">{statusText}</span>
                </div>

                <Board
                    squares={squares}
                    onPlay={handlePlay}
                    disabled={gameOver}
                    winningLine={winningLine}
                />

                <div className="ttt-actions">
                    <button type="button" className="ttt-btn" onClick={handleRestart}>
                        Restart
                    </button>
                </div>
            </section>

            <footer className="ttt-footer">
                <span className="ttt-footer__hint">
                    Tip: The winning line will glow when someone wins.
                </span>
            </footer>
        </main>
    );
}

export default TicTacToe;
