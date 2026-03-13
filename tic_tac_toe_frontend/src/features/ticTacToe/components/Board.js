/**
 * @fileoverview Tic Tac Toe board grid renderer.
 */

import React from 'react';
import Square from "./Square";

/**
 * @param {{
 *   squares: !Array<?string>,
 *   onPlay: function(number),
 *   disabled: boolean,
 *   winningLine: (?Array<number>),
 * }} props
 * @return {JSX.Element}
 */
function Board(props) {
    const {squares, onPlay, disabled, winningLine} = props;
    const winningSet = new Set(winningLine || []);

    return (
        <div className="ttt-board" role="grid" aria-label="Tic Tac Toe board">
            {squares.map((value, index) => (
                <div key={index} className="ttt-board__cell" role="gridcell">
                    <Square
                        value={value}
                        index={index}
                        onClick={() => onPlay(index)}
                        disabled={disabled || Boolean(value)}
                        isWinningSquare={winningSet.has(index)}
                    />
                </div>
            ))}
        </div>
    );
}

export default Board;
