import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const path = "./data.json";
const TODAY = moment(); // March 2026 (present date)

// Function to generate a random commit date (only past dates)
const randomDate = () => {
  const x = Math.floor(Math.random() * 55); // 0–54 weeks
  const y = Math.floor(Math.random() * 7); // 0–6 days

  const date = moment().subtract(1, "y").add(1, "d").add(x, "w").add(y, "d");

  // 🔒 Return null if date exceeds today (March 2026)
  if (date.isAfter(TODAY, "day")) return null;

  return date.format();
};

// Function to make n commits
const makeCommits = async (n) => {
  const git = simpleGit();
  let committed = 0;

  for (let i = 0; i < n; i++) {
    const date = randomDate();

    // ⏭️ Skip if date is null (future date)
    if (!date) {
      console.log(`⚠️  Skipped: generated date was in the future`);
      continue;
    }

    await jsonfile.writeFile(path, { date }, { spaces: 2 });
    await git.add([path]);
    await git.commit(`Commit for ${date}`, { "--date": date });
    console.log(`✅ Committed: ${date}`);
    committed++;
  }

  await git.push();
  console.log(`✅ Done! ${committed}/${n} commits pushed`);
};

makeCommits(10);
