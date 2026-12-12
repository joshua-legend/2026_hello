const os = require('os');
const path = require('path');
const ExcelJS = require('exceljs');
const pokemon = require('pokemon');

async function createPokemonExcel() {
  const names = [...new Set(pokemon.all('ko'))];
  const count = 300;

  if (names.length < count) {
    throw new Error(`포켓몬 이름이 ${count}개보다 적습니다.`);
  }

  for (let index = names.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [names[index], names[randomIndex]] = [names[randomIndex], names[index]];
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('포켓몬 목록');
  worksheet.columns = [
    { header: '번호', key: 'number', width: 10 },
    { header: '포켓몬 이름', key: 'name', width: 24 },
  ];
  worksheet.getRow(1).font = { bold: true };
  worksheet.addRows(
    names.slice(0, count).map((name, index) => ({
      number: index + 1,
      name,
    })),
  );

  const filePath = path.join(os.homedir(), 'Desktop', '포켓몬 엑셀.xlsx');
  await workbook.xlsx.writeFile(filePath);
  console.log(`랜덤 포켓몬 ${count}마리를 저장했습니다: ${filePath}`);
}

createPokemonExcel().catch((error) => {
  console.error('포켓몬 엑셀 파일 생성 실패:', error);
  process.exitCode = 1;
});