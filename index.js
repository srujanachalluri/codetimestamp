/*
import jsonfile from "jsonfile"; // import jsonfile module
import moment from "moment";
import simpleGit from "simple-git";
import random from "random";

const path = "./data.json"; // constant variable which stores the path of the json file

//const date = moment().format();
const date = moment().subtract(3, "d").format(); // const date variable stores timestamp similart to which github stores

const markCommit = (x, y) => {
  const date = moment()
    .subtract(1, "y")
    .add(1, "d")
    .add(x, "w")
    .add(y, "d")
    .format();
};

const makeCommits = (n) => {
  if (n == 0) return simpleGit.push();
  //const x = random.default.int(0, 54);
  //const y = random.default.int(0, 6);
  const x = Math.floor(Math.random() * 55); // 0 to 54
  const y = Math.floor(Math.random() * 7); // 0 to 6
  const date = moment()
    .subtract(1, "y")
    .add(1, "d")
    .add(x, "w")
    .add(y, "d")
    .format();
};

const data = {
  date: date,
};

console.log(date);

jsonfile.writeFile(path, data, () => {
  simpleGit().add([path]).commit(date, { "--date": date }).push();
});

makeCommits(10);

*/

import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const path = "./data.json";

// Function to generate a random commit date
const randomDate = () => {
  const x = Math.floor(Math.random() * 55); // 0–54 weeks
  const y = Math.floor(Math.random() * 7); // 0–6 days
  return moment().subtract(1, "y").add(1, "d").add(x, "w").add(y, "d").format();
};

// Function to make n commits
const makeCommits = async (n) => {
  const git = simpleGit();

  for (let i = 0; i < n; i++) {
    const date = randomDate();

    // Change data.json so Git can track it
    await jsonfile.writeFile(path, { date }, { spaces: 2 });

    await git.add([path]);
    await git.commit(`Commit for ${date}`, { "--date": date });
    console.log(`Committed: ${date}`);
  }

  await git.push();
  console.log(`✅ All commits pushed`);
};

// Make 10 commits
makeCommits(10);
