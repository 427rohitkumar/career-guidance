import fs from "fs";
import path from "path";

export function getStudent(roll) {
  const filePath = path.join(process.cwd(), "app/data/report.json");
  const json = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return json[roll] || null;
}
