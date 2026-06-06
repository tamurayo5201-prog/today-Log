# 今日ログ PWA バックグラウンド通知スターター

これは「今日ログ」をPWA化して、バックグラウンド通知に進めるための土台です。

## できること
- ホーム画面に追加できるPWAの土台
- Service Worker登録
- オフラインキャッシュ
- テスト通知
- Push通知を受け取るService Worker側のコード

## 重要
このファイルだけでは、毎日16:00/23:00の完全なバックグラウンド通知はできません。
理由は、バックグラウンド通知はサーバーからWeb Pushを送る必要があるためです。

## iPhoneで必要な条件
- HTTPSで公開されたURL
- ホーム画面に追加
- ホーム画面のアイコンから起動
- ユーザーが通知を許可
- Web Pushを送るサーバー

## 次の候補
1. GitHub Pages / Netlify / Vercel に置いてPWAとして動かす
2. OneSignalなどの通知サービスを使う
3. Firebase Cloud Messagingや自前Node.jsサーバーでPush送信する
