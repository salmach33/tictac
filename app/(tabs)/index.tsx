import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  const checkWinner = (b: (string | null)[]) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let line of lines) {
      const [a, b1, c] = line;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a];
      }
    }
    return null;
  };

  const checkDraw = (b: (string | null)[]) => {
    return b.every((cell) => cell !== null);
  };

  const handlePress = (index: number) => {
    if (board[index] || checkWinner(board)) return;

    const newBoard = [...board];
    newBoard[index] = isX ? "X" : "O";

    setBoard(newBoard);
    setIsX(!isX);
  };

  const winner = checkWinner(board);
  const draw = checkDraw(board);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsX(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>

      <Text style={styles.status}>
        {winner
          ? `Gagnant : ${winner}`
          : draw
          ? "Match nul !"
          : `Tour : ${isX ? "X" : "O"}`}
      </Text>

      <View style={styles.grid}>
        {board.map((cell, index) => (
          <TouchableOpacity
            key={index}
            style={styles.cell}
            onPress={() => handlePress(index)}
          >
            <Text style={styles.cellText}>{cell}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={resetGame}>
        <Text style={styles.resetText}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
    letterSpacing: 1,
  },

  status: {
    fontSize: 18,
    color: "#94a3b8",
    marginBottom: 25,
  },

  grid: {
    width: 320,
    height: 320,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },

  cell: {
    width: "33.33%",
    height: "33.33%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },

  cellText: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#38bdf8",
  },

  resetBtn: {
    marginTop: 30,
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: "#38bdf8",
    borderRadius: 12,
    shadowColor: "#38bdf8",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },

  resetText: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "bold",
  },
});