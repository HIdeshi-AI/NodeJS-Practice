const students = [
  { name: "An", scores: [8, 7] },
  { name: "Bình", scores: [0, 8] },
  { name: "Chi", scores: [11, 8] },
  { name: "  Dũng  ", scores: ["8", 8] },
  { name: "Mai", scores: [6, 7] }
];

function calculateAverage(scores) {
  if (!Array.isArray(scores) || scores.length !== 2) {
    throw new Error("Cần đúng hai điểm");
  }

  const numbers = Array.from(scores, value => {
    if ((typeof value !== "number" && typeof value !== "string") ||
        String(value).trim() === "") {
      throw new Error("Điểm bị thiếu hoặc sai kiểu");
    }

    const number = Number(value);
    if (!Number.isFinite(number) || number < 0 || number > 10) {
      throw new Error("Điểm phải từ 0 đến 10");
    }

    return number;
  });

  return (numbers[0] + numbers[1]) / 2;
}

const courseName = process.env.COURSE_NAME || "Node.js";
const jsonOutput = process.argv.includes("--json");
const results = [];
let invalidCount = 0;
let totalAverage = 0;

if (!jsonOutput) {
  console.log("Khóa học:", courseName);
}

for (const [index, student] of students.entries()) {
  const name = typeof student?.name === "string" ? student.name.trim() : "";

  try {
    if (!name) {
      throw new Error("Tên học viên không hợp lệ");
    }

    const average = calculateAverage(student.scores);
    results.push({ name, average });
    totalAverage += average;

    if (!jsonOutput) {
      console.log(name, average);
    }
  } catch (error) {
    console.error(name || `Bản ghi ${index + 1}`, error.message);
    invalidCount += 1;
    process.exitCode = 1;
  }
}

const validCount = results.length;
const classAverage = validCount > 0 ? totalAverage / validCount : null;

if (jsonOutput) {
  console.log(JSON.stringify({ courseName, students: results, validCount, invalidCount, classAverage }, null, 2));
} else {
  console.log("Số bản ghi hợp lệ:", validCount);
  console.log("Số bản ghi lỗi:", invalidCount);
  console.log(classAverage === null ? "Chưa có điểm hợp lệ" : `Điểm trung bình của lớp: ${classAverage}`);
}
