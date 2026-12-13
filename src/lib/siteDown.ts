// Set to false to bring the site back online.
export const SITE_DOWN = true;

export const SITE_DOWN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="initial-scale=1, minimum-scale=1, width=device-width">
<meta name="robots" content="noindex">
<title>Error 500 (Server Error)!!1</title>
<style>
*{margin:0;padding:0}
html,code{font:15px/22px arial,sans-serif}
html{background:#fff;color:#222;padding:15px}
body{margin:7% auto 0;max-width:390px;min-height:180px;padding:30px 0 15px}
* > body{background:url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200' fill='none' stroke='#9aa0a6' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'><rect x='40' y='30' width='120' height='40' rx='6'/><rect x='40' y='80' width='120' height='40' rx='6'/><rect x='40' y='130' width='120' height='40' rx='6'/><circle cx='60' cy='50' r='4' fill='#ea4335' stroke='none'/><circle cx='60' cy='100' r='4' fill='#ea4335' stroke='none'/><circle cx='60' cy='150' r='4' fill='#ea4335' stroke='none'/><line x1='90' y1='50' x2='140' y2='50'/><line x1='90' y1='100' x2='140' y2='100'/><line x1='90' y1='150' x2='140' y2='150'/><path d='M150 18 l-10 14 h12 l-10 14' stroke='#fbbc05'/></svg>`
)}") 100% 5px no-repeat;padding-right:205px}
p{margin:11px 0 22px;overflow:hidden}
ins{color:#777;text-decoration:none}
b{font-weight:bold}
@media screen and (max-width:772px){body{background:none;margin-top:0;max-width:none;padding-right:0}}
</style>
</head>
<body>
<p><b>500.</b> <ins>That’s an error.</ins></p>
<p>The server hosting this website is currently shut down and cannot handle your request. Please contact the site owner. <ins>That’s all we know.</ins></p>
</body>
</html>`;
