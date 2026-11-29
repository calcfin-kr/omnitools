// 따옴표 안의 구분자·줄바꿈과 ""(따옴표 이스케이프)를 처리하는 CSV 파서
export function parseCsv(text: string, delim: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false; // 따옴표 필드 안에 있는지
  let wasQuoted = false; // 현재 필드가 따옴표 필드였는지

  const endField = () => {
    row.push(wasQuoted ? field : field.trim());
    field = "";
    wasQuoted = false;
  };
  const endRow = () => {
    const blank = row.length === 0 && !wasQuoted && field.trim() === "";
    if (!blank) {
      endField();
      rows.push(row);
    }
    row = [];
    field = "";
  };

  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"' && !wasQuoted && field.trim() === "") {
      quoted = true;
      wasQuoted = true;
      field = "";
    } else if (c === delim) {
      endField();
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      endRow();
    } else if (!(wasQuoted && (c === " " || c === "\t"))) {
      field += c;
    }
  }
  if (quoted) throw new Error("닫히지 않은 따옴표(\")가 있습니다.");
  endRow();
  return rows;
}

// true/false 와 일반적인 숫자만 형 변환합니다. 앞자리 0(예: 우편번호, 전화번호)과
// 정밀도를 잃는 큰 숫자는 문자열 그대로 둡니다.
export function toTypedValue(raw: string): string | number | boolean {
  const lower = raw.toLowerCase();
  if (lower === "true") return true;
  if (lower === "false") return false;
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(raw) && raw.replace(/\D/g, "").length <= 15) return Number(raw);
  return raw;
}
