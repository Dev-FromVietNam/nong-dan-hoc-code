// Luật "mỗi lần chỉ sửa một ô": phân loại các file bị thay đổi.
const TIEN_TO_O = 'site/o-dat/';

export function phanLoaiThayDoi(files) {
  const cacO = new Set();
  const fileChung = [];
  const testRieng = [];

  for (const f of files.map((x) => x.replace(/\\/g, '/'))) {
    if (f.startsWith(TIEN_TO_O)) {
      const tenO = f.slice(TIEN_TO_O.length).split('/')[0];
      if (f.slice(TIEN_TO_O.length).includes('/') && !tenO.startsWith('_')) {
        cacO.add(tenO);
        continue;
      }
    }
    const test = f.match(/^tests\/([a-z0-9-]+)\.test\.js$/);
    if (test) testRieng.push({ file: f, tenO: test[1] });
    else fileChung.push(f);
  }

  // Test đặt tên theo ô (tests/<ten-o>.test.js) đi kèm ô đó, không tính là file chung.
  for (const t of testRieng) {
    if (!cacO.has(t.tenO)) fileChung.push(t.file);
  }

  return { cacO: [...cacO].sort(), fileChung };
}

export function kiemTraPhamVi(files) {
  const { cacO, fileChung } = phanLoaiThayDoi(files);
  const loi = [];
  if (cacO.length > 1) {
    loi.push(`Lần này sửa ${cacO.length} ô: ${cacO.join(', ')}. Mỗi lần chỉ được sửa một ô, mỗi người sửa ô của mình.`);
  }
  if (cacO.length >= 1 && fileChung.length) {
    loi.push(`Lần này sửa ô ${cacO.join(', ')} nhưng cũng sửa file chung của cả cánh đồng: ${fileChung.join(', ')}. Chỉ sửa trong thư mục ô của mình.`);
  }
  return { cacO, fileChung, loi };
}
