// オープニング演出を見たかどうか（同じタブの中だけ覚える）
try{var d=document.documentElement;if(sessionStorage.getItem("intro"))d.classList.add("intro-seen");if(location.pathname==="/")sessionStorage.setItem("intro","1")}catch(e){}
