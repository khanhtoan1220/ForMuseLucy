# Ngân Kỳ Cứu Thế — fork nhập vai Lâm Tri Ý (nkct-v16)

Fork cá nhân từ `abcxyzeric/ngan-ky-cuu-the`, đã sửa tại nguồn ba bundle:
- `panel-core`: một tab Lâm Tri Ý, một nguồn `Nhân vật.Lâm Tri Ý`, `user` đồng bộ một chiều.
- `boot`: wizard cố định Lâm Tri Ý / female / seamless, bỏ nhóm Thân phận, nhãn hảo cảm với Tạ Vân Chu.
- `phone-ui`: danh bạ không có Lâm Tri Ý/Trăng nhỏ, có Tạ Vân Chu.

## Host bằng GitHub Pages
1. Tạo repo GitHub tên `ForMuseLucy`, đẩy toàn bộ thư mục này lên nhánh `main`. Không đẩy `private.pem` (đã có trong `.gitignore`, khóa riêng giao tách ngoài repo).
2. Settings → Pages → Deploy from branch `main` / root.
3. Mở thử `https://khanhtoan1220.github.io/ForMuseLucy/v31/manifest.stable.json`.
4. Card `nkct-v16-mod.png` đã trỏ sẵn `https://khanhtoan1220.github.io/ForMuseLucy`.
5. Xóa IndexedDB `yinqi_code_cache` nếu bundle cũ vẫn chạy, tải lại trang, mở chat mới.

## Ký lại sau khi sửa bundle
```bash
node tools/build.mjs v31/manifest.stable.json /duong/dan/private.pem
# đồng bộ bundles sang beta rồi ký beta
node tools/build.mjs v31/manifest.beta.json /duong/dan/private.pem
cp v31/manifest.stable.json manifest.stable.json
cp v31/manifest.beta.json manifest.beta.json
```
Khóa công khai tương ứng đã nằm trong stub `mvu-zod` của card v16. Chỉ dùng cá nhân, không phát tán lại khi chưa được phép của tác giả gốc.
