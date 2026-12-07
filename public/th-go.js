// Threadsからの中継ページ：少し待ってから記事へ移動する
addEventListener('load', function () { var a = document.getElementById('th-go'); if (a) setTimeout(function () { location.replace(a.getAttribute('href')); }, 700); });
