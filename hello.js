const fs = require("fs");
const os = require("os");
const path = require("path");

const desktopPath = path.join(os.homedir(), "Desktop");
const year = new Date().getFullYear();

for (let month = 1; month <= 12; month += 1) {
  const folderName = `${year}년 ${month}월`;
  const folderPath = path.join(desktopPath, folderName);

  fs.mkdirSync(folderPath, { recursive: true });
  console.log(`폴더 생성 완료: ${folderPath}`);
}
