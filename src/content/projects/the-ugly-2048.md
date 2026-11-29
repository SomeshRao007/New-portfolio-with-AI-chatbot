---
title: "The Ugly 2048"
description: "Written in Python played through command Line"
image: "/images/2048.png"
github: "https://github.com/SomeshRao007/DSA_Assingment-.git"
order: 13
draft: false
---

Four keys and a grid of numbers. That is all 2048 asks for, which makes it a fair test for a terminal program.

## The problem

The assignment was a playable 2048 that runs in the command line. The hard part is the rules: tiles slide and merge in four directions, a new tile appears after each valid move, and the game has to notice when you win or when no move is left.

## What I built

Rather than write the merge logic four times, I kept one routine that merges a row to the left and let the other directions reuse it. Right reverses a row, merges it left and reverses it back. Up and down transpose the board, reuse the left or right move, then transpose back, so the merge rule only has to be right in one place.

- Python, using only the standard library
- `random` places each new tile: a 2, or a 4 about one time in eight
- `copy.deepcopy` keeps a snapshot, so a move that changes nothing gets caught
- `input()` and `print()` for the whole interface, with the board redrawn after every move that changes it

## Where it landed

It ships as a single Python script in the repo, run from a terminal. The game asks for a player name, reads W, A, S and D as moves on a 4x4 board, and declares a win when a 2048 tile appears. The repo also includes the project slide deck. The feedback called it an impressive game and said the BFS and DFS concepts were covered well.

Want to see how one merge routine handles all four directions? [See the code on GitHub](https://github.com/SomeshRao007/DSA_Assingment-.git) or ask Jarvis how it works.
