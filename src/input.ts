import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("作業時間(分)を入力してください: ", (workInput: string) => {
  const workMinutes = Number(workInput);
  console.log(`作業時間は ${workMinutes} 分ですね！`);
  rl.close();
});
