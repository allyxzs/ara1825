// Trilingual page (EN default / PT / ES).
export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1825 — Kayak Trip Planner</title><style>
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 520px at 12% -10%,#2dd4bf33,transparent 60%),radial-gradient(800px 500px at 95% 110%,#38bdf833,transparent 55%),#070d18;color:#eef6ff;min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:26px 20px 46px}
.top{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:8px 14px;backdrop-filter:blur(10px)}
.lang button{border:0;cursor:pointer;border-radius:999px;padding:7px 16px;font-weight:800;background:transparent;color:#cfe6ff}
.lang button.on{background:#2dd4bf;color:#10131a}
h1{font-size:clamp(28px,4.6vw,46px);margin:20px 0 6px;letter-spacing:-.02em}
.sub{color:#b9d2ea;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:22px}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:20px;backdrop-filter:blur(12px);box-shadow:0 24px 60px rgba(0,0,0,.35)}
.hero svg{width:100%;height:320px}
.tag{color:#2dd4bf;font-weight:800;text-transform:uppercase;letter-spacing:.14em;font-size:12px}
textarea{width:100%;min-height:230px;border-radius:16px;border:1px solid rgba(255,255,255,.18);background:rgba(3,8,16,.72);color:#e8f4ff;padding:14px;font-family:ui-monospace,Menlo,monospace;font-size:13px;line-height:1.5}
input[type=range]{width:100%;accent-color:#2dd4bf;height:34px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
button.act{border:0;cursor:pointer;border-radius:999px;padding:12px 22px;font-weight:800;background:linear-gradient(120deg,#2dd4bf,#38bdf8);color:#0c1210}
button.ghost{background:rgba(255,255,255,.09);color:#eaf5ff;border:1px solid rgba(255,255,255,.2)}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.metric{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:14px}
.metric b{display:block;font-size:30px;color:#2dd4bf;margin-top:4px}
.metric span{color:#b9d2ea;font-size:13px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:9px 8px;text-align:left;border-bottom:1px solid rgba(255,255,255,.1);overflow-wrap:anywhere}
th{color:#2dd4bf}.warn{background:rgba(248,113,113,.13);border:1px solid rgba(248,113,113,.4);border-radius:16px;padding:12px 14px;margin:8px 0}
.okbox{background:rgba(74,222,128,.12);border:1px solid rgba(74,222,128,.35);border-radius:16px;padding:12px 14px}
.verdict{font-size:26px;font-weight:900;color:#2dd4bf}
.foot{color:#93aec9;font-size:13px;line-height:1.6;margin-top:20px}
@media(max-width:820px){.grid{grid-template-columns:1fr!important}.hero{min-height:0!important}}
.grid{grid-template-columns:.9fr 1.1fr}.hero{border-radius:44px 14px 44px 14px}.hero svg{height:330px}
</style></head><body><div class="wrap">
<div class="top"><span class="pill">● ARA 1825 · 127.0.0.1:18250</span>
<span class="pill lang" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></span></div>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="desc"></p><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card hero"><div class="tag" data-i18n="hero"></div><svg viewBox="0 0 800 430" role="img"><path d="M60 90 Q300 40 420 150 Q540 260 740 210" fill="none" stroke="#2dd4bf" stroke-width="34" stroke-linecap="round" opacity=".35"/><path d="M60 90 Q300 40 420 150 Q540 260 740 210" fill="none" stroke="#38bdf8" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round"/><ellipse cx="400" cy="150" rx="95" ry="24" fill="#2dd4bf" transform="rotate(24 400 150)"/><circle cx="400" cy="128" r="20" fill="#fff"/><path d="M330 95 L475 205" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="322" cy="90" rx="30" ry="13" fill="#38bdf8" transform="rotate(38 322 90)"/><ellipse cx="483" cy="210" rx="30" ry="13" fill="#38bdf8" transform="rotate(38 483 210)"/><path d="M120 330 q30 -44 60 0 M610 330 q30 -44 60 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="6"/><circle cx="150" cy="300" r="12" fill="#2dd4bf"/><circle cx="650" cy="285" r="12" fill="#38bdf8"/></svg><p class="sub" data-i18n="hero_label"></p></section>
<section class="card"><div class="tag" data-i18n="controls"></div><p class="sub" data-i18n="input"></p>
<label><span data-i18n="slider"></span>: <b id="sliderval"></b></label>
<input type="range" id="slider">
<textarea id="input" spellcheck="false"></textarea>
<div class="btns"><button class="act" id="analyze" data-i18n="analyze"></button><button class="act ghost" id="demo" data-i18n="demo"></button></div>
<p class="sub" id="msg"></p></section>
<section class="card"><div class="tag" data-i18n="results"></div>
<p><span data-i18n="verdict"></span>: <span class="verdict" id="verdict">—</span></p>
<div class="tag" data-i18n="metrics"></div><div class="metrics" id="metrics"></div>
<div class="tag" style="margin-top:16px" data-i18n="warnings"></div><div id="warnings"></div></section>
<section class="card"><div class="tag" data-i18n="rows"></div><div style="overflow-x:auto"><table id="rows"></table></div></section>
</div>
<p class="foot"><b data-i18n="limits"></b>: <span data-i18n="limits_text"></span><br><span data-i18n="privacy"></span></p>
</div><script>
const I18N={"en": {"subtitle": "Local planner — your data never leaves this machine.", "hero": "Route board", "controls": "Your plan (JSON)", "input": "Edit the JSON, move the slider, then analyze.", "analyze": "Analyze", "demo": "Load demo", "results": "Results", "metrics": "Key numbers", "warnings": "Warnings", "rows": "Details", "limits": "Honest limits", "privacy": "Private by design: 127.0.0.1 only, no cloud, no telemetry, no CDN.", "loading": "Analyzing…", "error": "Could not analyze: ", "verdict": "Verdict", "none": "No warnings. Nice and clear.", "language": "Language", "v_ready": "Ready", "v_caution": "Caution", "v_blocked": "Blocked", "v_go": "Go", "v_no_go": "No-go", "v_feasible": "Feasible", "v_none_feasible": "No feasible option", "s_ok": "OK", "s_blocked": "Blocked", "s_caution": "Caution", "s_feasible": "Feasible", "s_missed": "Missed", "s_too_small": "Too small", "s_above_skill": "Above skill", "s_tight": "Tight", "s_best": "Best", "title": "ARA 1825 — Kayak Trip Planner", "hero_label": "River bend · paddles and segments", "slider": "Your skill level (1–5)", "limits_text": "Flow and class are the numbers you enter; rivers change fast. Check official gauges, local guides and put-in rules, and never paddle above your training.", "desc": "Plans a kayak descent segment by segment: adjusted speed, time with portages, a risk index from class/flow/portages, and segments above your skill level.", "m_total_km": "Total distance", "m_total_hours": "Total time (h)", "m_max_class": "Hardest class", "m_portages": "Portages", "m_risk_index": "Mean risk index", "w_above_skill": "A segment is above your skill level.", "w_high_flow": "High flow on a segment: power and consequences rise.", "w_many_portages": "Several portages: budget daylight and energy.", "r_name": "Segment", "r_distance_km": "Km", "r_class_level": "Class", "r_flow_m3s": "Flow (m³/s)", "r_hours": "Hours", "r_risk": "Risk", "r_status": "Status"}, "pt": {"subtitle": "Planejador local — seus dados nunca saem desta máquina.", "hero": "Painel da rota", "controls": "Seu plano (JSON)", "input": "Edite o JSON, mova o controle e analise.", "analyze": "Analisar", "demo": "Carregar demo", "results": "Resultados", "metrics": "Números-chave", "warnings": "Alertas", "rows": "Detalhes", "limits": "Limites honestos", "privacy": "Privado por desenho: só 127.0.0.1, sem nuvem, sem telemetria, sem CDN.", "loading": "Analisando…", "error": "Não foi possível analisar: ", "verdict": "Veredito", "none": "Sem alertas. Tudo claro.", "language": "Idioma", "v_ready": "Pronto", "v_caution": "Cuidado", "v_blocked": "Bloqueado", "v_go": "Pode ir", "v_no_go": "Não vá", "v_feasible": "Viável", "v_none_feasible": "Nenhuma opção viável", "s_ok": "OK", "s_blocked": "Bloqueado", "s_caution": "Cuidado", "s_feasible": "Viável", "s_missed": "Perdido", "s_too_small": "Pequeno demais", "s_above_skill": "Acima do nível", "s_tight": "Apertado", "s_best": "Melhor", "title": "ARA 1825 — Planejador de Descida de Caiaque", "hero_label": "Curva do rio · remos e trechos", "slider": "Seu nível (1–5)", "limits_text": "Vazão e classe são os números que você digita; rios mudam rápido. Consulte réguas oficiais, guias locais e regras de acesso, e nunca reme acima do seu treino.", "desc": "Planeja uma descida de caiaque trecho a trecho: velocidade ajustada, tempo com portagens, índice de risco por classe/vazão/portagens e trechos acima do seu nível.", "m_total_km": "Distância total", "m_total_hours": "Tempo total (h)", "m_max_class": "Classe mais dura", "m_portages": "Portagens", "m_risk_index": "Índice médio de risco", "w_above_skill": "Um trecho está acima do seu nível.", "w_high_flow": "Vazão alta num trecho: força e consequências sobem.", "w_many_portages": "Várias portagens: reserve luz do dia e energia.", "r_name": "Trecho", "r_distance_km": "Km", "r_class_level": "Classe", "r_flow_m3s": "Vazão (m³/s)", "r_hours": "Horas", "r_risk": "Risco", "r_status": "Estado"}, "es": {"subtitle": "Planificador local — tus datos nunca salen de esta máquina.", "hero": "Panel de la ruta", "controls": "Tu plan (JSON)", "input": "Edita el JSON, mueve el control y analiza.", "analyze": "Analizar", "demo": "Cargar demo", "results": "Resultados", "metrics": "Números clave", "warnings": "Avisos", "rows": "Detalles", "limits": "Límites honestos", "privacy": "Privado por diseño: solo 127.0.0.1, sin nube, sin telemetría, sin CDN.", "loading": "Analizando…", "error": "No se pudo analizar: ", "verdict": "Veredicto", "none": "Sin avisos. Todo claro.", "language": "Idioma", "v_ready": "Listo", "v_caution": "Precaución", "v_blocked": "Bloqueado", "v_go": "Adelante", "v_no_go": "No salir", "v_feasible": "Viable", "v_none_feasible": "Ninguna opción viable", "s_ok": "OK", "s_blocked": "Bloqueado", "s_caution": "Precaución", "s_feasible": "Viable", "s_missed": "Perdido", "s_too_small": "Demasiado pequeño", "s_above_skill": "Sobre el nivel", "s_tight": "Justo", "s_best": "Mejor", "title": "ARA 1825 — Planificador de Ruta en Kayak", "hero_label": "Curva del río · remos y tramos", "slider": "Tu nivel (1–5)", "limits_text": "El caudal y la clase son los números que escribes; los ríos cambian rápido. Consulta medidores oficiales, guías locales y normas de acceso, y nunca remes sobre tu entrenamiento.", "desc": "Planifica un descenso en kayak tramo a tramo: velocidad ajustada, tiempo con porteos, índice de riesgo por clase/caudal/porteos y tramos sobre tu nivel.", "m_total_km": "Distancia total", "m_total_hours": "Tiempo total (h)", "m_max_class": "Clase más dura", "m_portages": "Porteos", "m_risk_index": "Índice medio de riesgo", "w_above_skill": "Un tramo está sobre tu nivel.", "w_high_flow": "Caudal alto en un tramo: suben fuerza y consecuencias.", "w_many_portages": "Varios porteos: reserva luz diurna y energía.", "r_name": "Tramo", "r_distance_km": "Km", "r_class_level": "Clase", "r_flow_m3s": "Caudal (m³/s)", "r_hours": "Horas", "r_risk": "Riesgo", "r_status": "Estado"}};const DEMO={"skill_level": 2, "base_speed_kmh": 4.0, "segments": [{"name": "Ponte Velha", "distance_km": 6, "flow_m3s": 22, "class_level": 1, "portages": 0}, {"name": "Correderas do Moinho", "distance_km": 4.5, "flow_m3s": 38, "class_level": 2, "portages": 1}, {"name": "Cânion Estreito", "distance_km": 3, "flow_m3s": 85, "class_level": 4, "portages": 2}, {"name": "Remanso Final", "distance_km": 5, "flow_m3s": 30, "class_level": 1, "portages": 0}]};const SLIDER={"path": "skill_level", "min": 1, "max": 5, "step": 1};const API="/api/plan";
let lang=localStorage.getItem("ara1825-lang")||"en";if(!I18N[lang])lang="en";
const $=id=>document.getElementById(id);
function t(k){return (I18N[lang]&&I18N[lang][k])||I18N.en[k]||k}
function applyLang(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;localStorage.setItem("ara1825-lang",lang);
document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.getAttribute("data-i18n"))});
document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.getAttribute("data-lang")===lang));
if(window.__last)render(window.__last)}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.getAttribute("data-lang");applyLang()}));
function syncSlider(){try{const o=JSON.parse($("input").value);o[SLIDER.path]=Number($("slider").value);$("input").value=JSON.stringify(o,null,2);$("sliderval").textContent=$("slider").value}catch(e){}}
$("slider").min=SLIDER.min;$("slider").max=SLIDER.max;$("slider").step=SLIDER.step;$("slider").value=DEMO[SLIDER.path];
$("slider").addEventListener("input",syncSlider);
function loadDemo(){$("input").value=JSON.stringify(DEMO,null,2);$("slider").value=DEMO[SLIDER.path];$("sliderval").textContent=DEMO[SLIDER.path]}
$("demo").addEventListener("click",()=>{loadDemo();analyze()});
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function render(r){window.__last=r;$("verdict").textContent=t("v_"+r.verdict);
$("metrics").innerHTML=r.metrics.map(m=>'<div class="metric"><span>'+esc(t("m_"+m.key))+'</span><b>'+esc(m.value)+(m.unit?' <small>'+esc(m.unit)+'</small>':'')+'</b></div>').join("");
$("warnings").innerHTML=r.warnings.length?r.warnings.map(w=>'<div class="warn">'+esc(t(w))+'</div>').join(""):'<div class="okbox">'+esc(t("none"))+'</div>';
if(r.rows.length){const keys=Object.keys(r.rows[0]);
$("rows").innerHTML="<tr>"+keys.map(k=>"<th>"+esc(t("r_"+k))+"</th>").join("")+"</tr>"+r.rows.map(row=>"<tr>"+keys.map(k=>"<td>"+esc(k==="status"?t("s_"+row[k]):row[k])+"</td>").join("")+"</tr>").join("")}}
async function analyze(){$("msg").textContent=t("loading");
try{const body=$("input").value;JSON.parse(body);
const res=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:body});
const data=await res.json();if(!res.ok)throw new Error(data.error||res.status);
$("msg").textContent="";render(data)}catch(e){$("msg").textContent=t("error")+e.message}}
$("analyze").addEventListener("click",analyze);
loadDemo();applyLang();analyze();
</script></body></html>
`;
