function createPair<S, N>(v1: S, v2: N): [S, N] {
  return [v1, v2];
}
const pair = createPair<string, number>("Hello", 100);
console.log(pair);
