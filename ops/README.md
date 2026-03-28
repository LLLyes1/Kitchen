# Kitchen 一键发布

## 1) 本地打包（Windows PowerShell）
```powershell
cd C:\Users\lijk\Documents\Kitchen
powershell -ExecutionPolicy Bypass -File .\ops\package-release.ps1
```

打包后会在桌面生成 `Kitchen-release-时间戳.zip`。

## 2) 上传 zip 到服务器
上传到：`/root/Kitchen-latest.zip`

## 3) 服务器发布
```bash
bash /opt/Kitchen/ops/deploy-from-zip.sh /root/Kitchen-latest.zip
```

可选参数：
```bash
bash /opt/Kitchen/ops/deploy-from-zip.sh <zip路径> <部署目录> <pm2应用名>
```

示例：
```bash
bash /opt/Kitchen/ops/deploy-from-zip.sh /root/Kitchen-latest.zip /opt/Kitchen kitchen-web
```
