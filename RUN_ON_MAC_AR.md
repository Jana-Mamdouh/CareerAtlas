# تشغيل CareerAtlas على Mac

1. فكّي ضغط الملف ZIP.
2. افتحي Terminal، اكتبي `cd ` (وفيه مسافة بعد cd)، واسحبي فولدر CareerAtlas من Finder للـTerminal واضغطي Enter.
3. لو Node.js مش متثبت، نزّلي إصدار Node.js 24 LTS من https://nodejs.org/ أو استخدمي Homebrew.
4. اتأكدي من الإصدار بالأمر `node -v`، ثم نفّذي:
   
   ```bash
   npm ci
   npm start
   ```

5. افتحي Chrome على http://localhost:4200
6. لإيقاف التشغيل اضغطي Ctrl+C في الـTerminal.

## GitHub

اعملي repository باسم `CareerAtlas-Angular` بدون README من GitHub. من داخل فولدر المشروع:

```bash
git init
git add .
git commit -m "feat: launch CareerAtlas Angular job tracker"
git branch -M main
git remote add origin https://github.com/Jana-Mamdouh/CareerAtlas-Angular.git
git push -u origin main
```

لو اسم حسابك أو الـrepository مختلف، استبدلي الرابط برابط الـrepository الجديد. لو الـrepository فيه commits بالفعل، استخدمي clone أو repository جديد فاضي بدل الأمر أعلاه. ممكن GitHub يطلب المصادقة عن طريق المتصفح أو token. ما ترفعيش node_modules ولا dist ولا أي بيانات شخصية.

لإنشاء Live Demo: Settings → Pages → Build and deployment → Source: GitHub Actions. افتحي Actions → Deploy to GitHub Pages → Run workflow. استني نجاح الـdeployment.
